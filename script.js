// Application State
        const state = {
            currentUser: null,
            currentRole: null,
            events: [],
            users: [],
            resources: [],
            notifications: [],
            participants: [],
            feedback: [],
            currentMonth: new Date().getMonth(),
            currentYear: new Date().getFullYear()
        };

        // DOM Elements
        const loginPage = document.getElementById('login-page');
        const app = document.getElementById('app');
        const loginForm = document.getElementById('login-form');
        const logoutBtn = document.getElementById('logout-btn');
        const currentUserSpan = document.getElementById('current-user');
        const currentRoleSpan = document.getElementById('current-role');
        const userAvatar = document.getElementById('user-avatar');
        const navItems = document.querySelectorAll('.nav-item');
        const pages = document.querySelectorAll('.page');
        const adminDashboard = document.getElementById('admin-dashboard');
        const adminOnlyElements = document.querySelectorAll('.admin-only');
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        const notificationBell = document.querySelector('.notification-bell');
        const notificationPanel = document.querySelector('.notification-panel');
        const closeNotifications = document.getElementById('close-notifications');
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        const resourceModal = document.getElementById('resource-modal');
        const userModal = document.getElementById('user-modal');

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Check if user is already logged in (for demo purposes)
            const savedUser = localStorage.getItem('currentUser');
            const savedRole = localStorage.getItem('currentRole');
            
            if (savedUser && savedRole) {
                login(savedUser, savedRole);
            }

            // Set up event listeners
            loginForm.addEventListener('submit', handleLogin);
            logoutBtn.addEventListener('click', handleLogout);
            
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    const pageId = this.getAttribute('data-page');
                    showPage(pageId);
                    
                    // Update active nav item
                    navItems.forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Update page title
                    document.querySelector('.page-title').textContent = 
                        this.querySelector('span').textContent;
                    
                    // Close sidebar on mobile
                    if (window.innerWidth <= 992) {
                        sidebar.classList.remove('active');
                    }
                });
            });

            // Menu toggle for mobile
            menuToggle.addEventListener('click', function() {
                sidebar.classList.toggle('active');
            });

            // Notification panel
            notificationBell.addEventListener('click', function() {
                notificationPanel.classList.toggle('active');
            });

            closeNotifications.addEventListener('click', function() {
                notificationPanel.classList.remove('active');
            });

            // Quick action buttons
            document.querySelectorAll('.quick-actions button, .page-actions button').forEach(button => {
                if (button.hasAttribute('data-page')) {
                    button.addEventListener('click', function() {
                        const pageId = this.getAttribute('data-page');
                        showPage(pageId);
                        
                        // Update active nav item
                        navItems.forEach(i => i.classList.remove('active'));
                        document.querySelector(`.nav-item[data-page="${pageId}"]`).classList.add('active');
                        
                        // Update page title
                        document.querySelector('.page-title').textContent = 
                            document.querySelector(`.nav-item[data-page="${pageId}"] span`).textContent;
                    });
                }
            });

            // Tab functionality
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    
                    // Update active tab
                    tabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Show corresponding tab content
                    tabContents.forEach(content => {
                        content.classList.remove('active');
                        if (content.id === tabId) {
                            content.classList.add('active');
                        }
                    });
                });
            });

            // Initialize calendar
            initCalendar();
            
            // Load sample data for demo
            loadSampleData();
            
            // Update dashboard
            updateDashboard();
            
            // Initialize charts
            initCharts();
            
            // Set up modals
            setupModals();
        });

        // Login handler
        function handleLogin(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            // Simple validation (in a real app, this would be server-side)
            if (username && password && role) {
                // Show loading state
                const submitBtn = loginForm.querySelector('button');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<div class="spinner"></div>';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    login(username, role);
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1000);
            } else {
                alert('Please fill in all fields');
            }
        }

        // Login function
        function login(username, role) {
            state.currentUser = username;
            state.currentRole = role;
            
            // Update UI
            currentUserSpan.textContent = username;
            currentRoleSpan.textContent = role.charAt(0).toUpperCase() + role.slice(1);
            userAvatar.textContent = username.substring(0, 2).toUpperCase();
            
            // Show/hide elements based on role
            if (role === 'admin') {
                adminDashboard.classList.remove('hidden');
                adminOnlyElements.forEach(el => el.classList.remove('hidden'));
            } else {
                adminDashboard.classList.add('hidden');
                adminOnlyElements.forEach(el => el.classList.add('hidden'));
            }
            
            // Switch to app view
            loginPage.classList.add('hidden');
            app.classList.remove('hidden');
            
            // Save to localStorage (for demo persistence)
            localStorage.setItem('currentUser', username);
            localStorage.setItem('currentRole', role);
            
            // Update dashboard with user-specific data
            updateDashboard();
            
            // Load notifications
            loadNotifications();
        }

        // Logout handler
        function handleLogout() {
            state.currentUser = null;
            state.currentRole = null;
            
            // Clear localStorage
            localStorage.removeItem('currentUser');
            localStorage.removeItem('currentRole');
            
            // Switch to login view
            app.classList.add('hidden');
            loginPage.classList.remove('hidden');
            
            // Reset form
            loginForm.reset();
        }

        // Show specific page
        function showPage(pageId) {
            pages.forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
            
            // Update page-specific content
            if (pageId === 'dashboard') {
                updateDashboard();
            } else if (pageId === 'events') {
                displayEvents();
            } else if (pageId === 'calendar') {
                renderCalendar();
            } else if (pageId === 'approvals') {
                displayApprovals();
            } else if (pageId === 'participants') {
                displayParticipants();
            } else if (pageId === 'resources') {
                displayResources();
            } else if (pageId === 'feedback') {
                displayFeedback();
            } else if (pageId === 'reports') {
                displayReports();
            } else if (pageId === 'users') {
                displayUsers();
            } else if (pageId === 'settings') {
                // Settings page doesn't need special initialization
            }
        }

        // Initialize calendar
        function initCalendar() {
            document.getElementById('prev-month').addEventListener('click', function() {
                state.currentMonth--;
                if (state.currentMonth < 0) {
                    state.currentMonth = 11;
                    state.currentYear--;
                }
                renderCalendar();
            });
            
            document.getElementById('next-month').addEventListener('click', function() {
                state.currentMonth++;
                if (state.currentMonth > 11) {
                    state.currentMonth = 0;
                    state.currentYear++;
                }
                renderCalendar();
            });
            
            document.getElementById('today-btn').addEventListener('click', function() {
                const today = new Date();
                state.currentMonth = today.getMonth();
                state.currentYear = today.getFullYear();
                renderCalendar();
            });
        }

        // Render calendar
        function renderCalendar() {
            const monthNames = [
                'January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'
            ];
            
            document.getElementById('current-month').textContent = 
                `${monthNames[state.currentMonth]} ${state.currentYear}`;
            
            const firstDay = new Date(state.currentYear, state.currentMonth, 1);
            const lastDay = new Date(state.currentYear, state.currentMonth + 1, 0);
            const daysInMonth = lastDay.getDate();
            const startingDay = firstDay.getDay();
            
            const calendarGrid = document.getElementById('calendar-grid');
            calendarGrid.innerHTML = '';
            
            // Add day headers
            const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            dayHeaders.forEach(day => {
                const dayElement = document.createElement('div');
                dayElement.className = 'calendar-day header';
                dayElement.textContent = day;
                calendarGrid.appendChild(dayElement);
            });
            
            // Add empty cells for days before the first day of the month
            for (let i = 0; i < startingDay; i++) {
                const emptyDay = document.createElement('div');
                emptyDay.className = 'calendar-day';
                calendarGrid.appendChild(emptyDay);
            }
            
            // Add days of the month
            const today = new Date();
            for (let day = 1; day <= daysInMonth; day++) {
                const dayElement = document.createElement('div');
                dayElement.className = 'calendar-day';
                
                const dayNumber = document.createElement('div');
                dayNumber.className = 'day-number';
                dayNumber.textContent = day;
                dayElement.appendChild(dayNumber);
                
                // Check if this is today
                if (state.currentYear === today.getFullYear() && 
                    state.currentMonth === today.getMonth() && 
                    day === today.getDate()) {
                    dayElement.classList.add('today');
                }
                
                // Check if there are events on this day
                const eventsOnDay = state.events.filter(event => {
                    const eventDate = new Date(event.date);
                    return eventDate.getFullYear() === state.currentYear &&
                           eventDate.getMonth() === state.currentMonth &&
                           eventDate.getDate() === day &&
                           event.status === 'approved';
                });
                
                if (eventsOnDay.length > 0) {
                    dayElement.classList.add('has-event');
                    
                    // Add event indicators
                    const eventIndicator = document.createElement('div');
                    eventIndicator.className = 'event-indicator';
                    
                    // Limit to 3 indicators
                    const eventsToShow = eventsOnDay.slice(0, 3);
                    eventsToShow.forEach(event => {
                        const dot = document.createElement('div');
                        dot.className = 'event-dot';
                        eventIndicator.appendChild(dot);
                    });
                    
                    dayElement.appendChild(eventIndicator);
                    
                    // Add click event to show event details
                    dayElement.addEventListener('click', function() {
                        alert(`Events on ${monthNames[state.currentMonth]} ${day}, ${state.currentYear}:\n\n` +
                              eventsOnDay.map(e => `• ${e.title} (${e.venue})`).join('\n'));
                    });
                }
                
                calendarGrid.appendChild(dayElement);
            }
        }

        // Load sample data for demo
        function loadSampleData() {
            // Sample events
            state.events = [
                {
                    id: 1,
                    title: "Annual Science Fair",
                    date: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    startTime: "10:00",
                    endTime: "16:00",
                    venue: "Science Building Hall",
                    description: "Showcasing innovative projects from science departments",
                    category: "academic",
                    department: "science",
                    organizer: "Dr. Smith",
                    status: "approved",
                    capacity: 200,
                    participants: ["john_doe", "jane_smith", "robert_johnson"],
                    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                    resources: ["projector", "microphone", "tables"]
                },
                {
                    id: 2,
                    title: "Cultural Festival",
                    date: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    startTime: "14:00",
                    endTime: "20:00",
                    venue: "Main Auditorium",
                    description: "Celebrating diverse cultures on campus",
                    category: "cultural",
                    department: "arts",
                    organizer: "Cultural Club",
                    status: "approved",
                    capacity: 500,
                    participants: ["john_doe", "alex_williams"],
                    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                    resources: ["speakers", "microphone", "chairs"]
                },
                {
                    id: 3,
                    title: "Career Development Workshop",
                    date: new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    startTime: "09:00",
                    endTime: "12:00",
                    venue: "Business Hall Room 101",
                    description: "Preparing students for the job market",
                    category: "workshop",
                    department: "business",
                    organizer: "Career Services",
                    status: "pending",
                    capacity: 100,
                    participants: [],
                    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                    resources: ["projector", "whiteboard"]
                },
                {
                    id: 4,
                    title: "Inter-department Sports Tournament",
                    date: new Date(new Date().getTime() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    startTime: "08:00",
                    endTime: "18:00",
                    venue: "Sports Complex",
                    description: "Annual sports competition between departments",
                    category: "sports",
                    department: "engineering",
                    organizer: "Sports Committee",
                    status: "pending",
                    capacity: 300,
                    participants: [],
                    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                    resources: []
                }
            ];
            
            // Sample users
            state.users = [
                { id: 1, name: "John Doe", email: "john.doe@university.edu", role: "admin", department: "computer-science", status: "active", lastLogin: "2023-06-15" },
                { id: 2, name: "Jane Smith", email: "jane.smith@university.edu", role: "staff", department: "science", status: "active", lastLogin: "2023-06-14" },
                { id: 3, name: "Robert Johnson", email: "robert.johnson@university.edu", role: "student", department: "engineering", status: "active", lastLogin: "2023-06-13" },
                { id: 4, name: "Emily Davis", email: "emily.davis@university.edu", role: "student", department: "arts", status: "active", lastLogin: "2023-06-12" },
                { id: 5, name: "Michael Wilson", email: "michael.wilson@university.edu", role: "staff", department: "business", status: "inactive", lastLogin: "2023-05-20" }
            ];
            
            // Sample resources
            state.resources = [
                { id: 1, name: "Projector", type: "equipment", quantity: 5, available: 3, description: "HD Projector with HDMI input" },
                { id: 2, name: "Microphone", type: "equipment", quantity: 10, available: 8, description: "Wireless handheld microphones" },
                { id: 3, name: "Main Auditorium", type: "venue", quantity: 1, available: 1, description: "Large auditorium with 500 seating capacity" },
                { id: 4, name: "Whiteboard", type: "equipment", quantity: 15, available: 12, description: "Mobile whiteboards with markers" },
                { id: 5, name: "Extra Chairs", type: "furniture", quantity: 200, available: 180, description: "Folding chairs for additional seating" }
            ];
            
            // Sample participants
            state.participants = [
                { id: 1, name: "Robert Johnson", email: "robert.johnson@university.edu", department: "engineering", eventId: 1, registrationDate: "2023-06-10", status: "registered" },
                { id: 2, name: "Emily Davis", email: "emily.davis@university.edu", department: "arts", eventId: 1, registrationDate: "2023-06-11", status: "registered" },
                { id: 3, name: "Alex Williams", email: "alex.williams@university.edu", department: "science", eventId: 2, registrationDate: "2023-06-12", status: "registered" },
                { id: 4, name: "Sarah Brown", email: "sarah.brown@university.edu", department: "business", eventId: 2, registrationDate: "2023-06-13", status: "registered" }
            ];
            
            // Sample feedback
            state.feedback = [
                { id: 1, eventId: 1, userId: "robert_johnson", rating: 5, comment: "Great event with interesting projects!", submittedAt: "2023-06-01" },
                { id: 2, eventId: 1, userId: "emily_davis", rating: 4, comment: "Well organized but could use more interactive elements.", submittedAt: "2023-06-02" },
                { id: 3, eventId: 2, userId: "alex_williams", rating: 5, comment: "Amazing cultural performances! Loved the diversity.", submittedAt: "2023-05-20" }
            ];
            
            // If user is logged in, add them as participant to some events for demo
            if (state.currentUser) {
                state.events[0].participants.push(state.currentUser);
                state.events[1].participants.push(state.currentUser);
            }
        }

        // Load notifications
        function loadNotifications() {
            state.notifications = [
                {
                    id: 1,
                    title: "New Event Submission",
                    message: "Career Development Workshop needs approval",
                    time: "10 minutes ago",
                    type: "approval"
                },
                {
                    id: 2,
                    title: "Event Reminder",
                    message: "Annual Science Fair is in 5 days",
                    time: "1 hour ago",
                    type: "reminder"
                },
                {
                    id: 3,
                    title: "Registration Confirmation",
                    message: "You have successfully registered for Cultural Festival",
                    time: "2 days ago",
                    type: "confirmation"
                }
            ];
            
            // Update notification count
            document.querySelector('.notification-count').textContent = state.notifications.length;
            
            // Render notifications
            const notificationsList = document.getElementById('notifications-list');
            notificationsList.innerHTML = '';
            
            state.notifications.forEach(notification => {
                const notificationElement = document.createElement('div');
                notificationElement.className = 'notification-item';
                notificationElement.innerHTML = `
                    <div class="notification-title">${notification.title}</div>
                    <div class="notification-message">${notification.message}</div>
                    <div class="notification-time">${notification.time}</div>
                `;
                notificationsList.appendChild(notificationElement);
            });
        }

        // Update dashboard with current data
        function updateDashboard() {
            const totalEvents = state.events.length;
            const upcomingEvents = state.events.filter(event => 
                new Date(event.date) >= new Date() && event.status === 'approved'
            ).length;
            const pendingApprovals = state.events.filter(event => 
                event.status === 'pending'
            ).length;
            const registeredEvents = state.events.filter(event => 
                event.participants.includes(state.currentUser)
            ).length;
            
            document.getElementById('total-events').textContent = totalEvents;
            document.getElementById('pending-approvals-count').textContent = pendingApprovals;
            document.getElementById('registered-events-count').textContent = registeredEvents;
            
            // Calculate feedback pending (events user attended but hasn't provided feedback)
            const feedbackPending = state.events.filter(event => {
                const eventDate = new Date(event.date);
                return eventDate < new Date() && 
                       event.status === 'approved' && 
                       event.participants.includes(state.currentUser) &&
                       !state.feedback.some(f => f.eventId === event.id && f.userId === state.currentUser);
            }).length;
            
            document.getElementById('feedback-pending').textContent = feedbackPending;
            
            // Update upcoming events list
            const upcomingEventsList = document.getElementById('upcoming-events-list');
            upcomingEventsList.innerHTML = '';
            
            const upcomingEventsData = state.events
                .filter(event => new Date(event.date) >= new Date() && event.status === 'approved')
                .slice(0, 5); // Show only 5 most recent
            
            if (upcomingEventsData.length === 0) {
                upcomingEventsList.innerHTML = '<div class="event-item">No upcoming events</div>';
            } else {
                upcomingEventsData.forEach(event => {
                    const eventItem = document.createElement('div');
                    eventItem.className = 'event-item';
                    
                    const eventDate = new Date(event.date).toLocaleDateString();
                    const isRegistered = event.participants.includes(state.currentUser);
                    
                    eventItem.innerHTML = `
                        <div class="event-details">
                            <div class="event-title">${event.title}</div>
                            <div class="event-meta">
                                <span><i class="far fa-calendar"></i> ${eventDate}</span>
                                <span><i class="fas fa-map-marker-alt"></i> ${event.venue}</span>
                            </div>
                        </div>
                        <div class="event-actions">
                            ${isRegistered ? 
                                '<span class="text-success"><i class="fas fa-check-circle"></i> Registered</span>' : 
                                `<button class="btn btn-primary btn-sm register-btn" data-id="${event.id}">Register</button>`}
                        </div>
                    `;
                    
                    upcomingEventsList.appendChild(eventItem);
                });
                
                // Add event listeners to register buttons
                document.querySelectorAll('.register-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const eventId = parseInt(this.getAttribute('data-id'));
                        registerForEvent(eventId);
                    });
                });
            }
            
            // Update recent activity
            const recentActivity = document.getElementById('recent-activity');
            recentActivity.innerHTML = '';
            
            const activities = [
                { action: 'created', target: 'Career Development Workshop', time: '2 hours ago' },
                { action: 'registered for', target: 'Cultural Festival', time: '1 day ago' },
                { action: 'submitted feedback for', target: 'Annual Science Fair', time: '2 days ago' },
                { action: 'approved', target: 'Inter-department Sports Tournament', time: '3 days ago' }
            ];
            
            activities.forEach(activity => {
                const activityItem = document.createElement('div');
                activityItem.className = 'event-item';
                activityItem.innerHTML = `
                    <div class="event-details">
                        <div>You ${activity.action} <strong>${activity.target}</strong></div>
                        <div class="event-meta">${activity.time}</div>
                    </div>
                `;
                recentActivity.appendChild(activityItem);
            });
            
            // Update pending approvals list (admin only)
            if (state.currentRole === 'admin') {
                const pendingApprovalsList = document.getElementById('pending-approvals-list');
                pendingApprovalsList.innerHTML = '';
                
                const pendingEvents = state.events.filter(event => event.status === 'pending');
                
                if (pendingEvents.length === 0) {
                    pendingApprovalsList.innerHTML = '<div class="event-item">No pending approvals</div>';
                } else {
                    pendingEvents.forEach(event => {
                        const eventItem = document.createElement('div');
                        eventItem.className = 'event-item';
                        
                        const eventDate = new Date(event.date).toLocaleDateString();
                        
                        eventItem.innerHTML = `
                            <div class="event-details">
                                <div class="event-title">${event.title}</div>
                                <div class="event-meta">
                                    <span><i class="far fa-calendar"></i> ${eventDate}</span>
                                    <span><i class="fas fa-map-marker-alt"></i> ${event.venue}</span>
                                    <span>Organizer: ${event.organizer}</span>
                                </div>
                            </div>
                            <div class="event-actions">
                                <button class="btn btn-success btn-sm approve-btn" data-id="${event.id}">Approve</button>
                                <button class="btn btn-danger btn-sm reject-btn" data-id="${event.id}">Reject</button>
                            </div>
                        `;
                        
                        pendingApprovalsList.appendChild(eventItem);
                    });
                    
                    // Add event listeners to approval buttons
                    document.querySelectorAll('.approve-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const eventId = parseInt(this.getAttribute('data-id'));
                            updateEventStatus(eventId, 'approved');
                        });
                    });
                    
                    document.querySelectorAll('.reject-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const eventId = parseInt(this.getAttribute('data-id'));
                            updateEventStatus(eventId, 'rejected');
                        });
                    });
                }
            }
        }

        // Display all events
        function displayEvents() {
            const eventsList = document.getElementById('events-list');
            eventsList.innerHTML = '';
            
            const approvedEvents = state.events.filter(event => event.status === 'approved');
            
            if (approvedEvents.length === 0) {
                eventsList.innerHTML = '<div class="card text-center">No events available</div>';
                return;
            }
            
            approvedEvents.forEach(event => {
                const eventCard = document.createElement('div');
                eventCard.className = 'card mb-20';
                
                const eventDate = new Date(event.date).toLocaleDateString();
                const isRegistered = event.participants.includes(state.currentUser);
                const participantsCount = event.participants.length;
                const capacityText = event.capacity ? `${participantsCount}/${event.capacity}` : participantsCount;
                
                eventCard.innerHTML = `
                    <div class="card-header">
                        <h3 class="card-title">${event.title}</h3>
                        <span class="status-badge status-approved">Approved</span>
                    </div>
                    <div style="display: flex; gap: 20px;">
                        ${event.image ? `<img src="${event.image}" alt="${event.title}" style="width: 150px; height: 100px; object-fit: cover; border-radius: 8px;">` : ''}
                        <div style="flex: 1;">
                            <p><strong>Date:</strong> ${eventDate}</p>
                            <p><strong>Time:</strong> ${event.startTime} - ${event.endTime}</p>
                            <p><strong>Venue:</strong> ${event.venue}</p>
                            <p><strong>Category:</strong> ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</p>
                            <p><strong>Department:</strong> ${event.department.charAt(0).toUpperCase() + event.department.slice(1)}</p>
                            <p><strong>Participants:</strong> ${capacityText}</p>
                            <p>${event.description}</p>
                            <p><strong>Organizer:</strong> ${event.organizer}</p>
                            <div class="mt-20">
                                ${isRegistered ? 
                                    '<span class="text-success"><i class="fas fa-check-circle"></i> You are registered for this event</span>' : 
                                    `<button class="btn btn-primary register-btn" data-id="${event.id}">Register for Event</button>`}
                            </div>
                        </div>
                    </div>
                `;
                
                eventsList.appendChild(eventCard);
            });
            
            // Add event listeners to register buttons
            document.querySelectorAll('.register-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const eventId = parseInt(this.getAttribute('data-id'));
                    registerForEvent(eventId);
                });
            });
        }

        // Display approvals table (admin only)
        function displayApprovals() {
            const tableBody = document.getElementById('approvals-table-body');
            tableBody.innerHTML = '';
            
            state.events.forEach(event => {
                const row = document.createElement('tr');
                
                const eventDate = new Date(event.date).toLocaleDateString();
                const statusClass = `status-${event.status}`;
                
                row.innerHTML = `
                    <td>${event.title}</td>
                    <td>${eventDate}</td>
                    <td>${event.venue}</td>
                    <td>${event.organizer}</td>
                    <td>${event.department.charAt(0).toUpperCase() + event.department.slice(1)}</td>
                    <td><span class="status-badge ${statusClass}">${event.status.charAt(0).toUpperCase() + event.status.slice(1)}</span></td>
                    <td>
                        ${event.status === 'pending' ? 
                            `<button class="btn btn-success btn-sm approve-btn" data-id="${event.id}">Approve</button>
                             <button class="btn btn-danger btn-sm reject-btn" data-id="${event.id}">Reject</button>` : 
                            `<button class="btn btn-outline btn-sm edit-btn" data-id="${event.id}">Edit</button>`}
                    </td>
                `;
                
                tableBody.appendChild(row);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.approve-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const eventId = parseInt(this.getAttribute('data-id'));
                    updateEventStatus(eventId, 'approved');
                });
            });
            
            document.querySelectorAll('.reject-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const eventId = parseInt(this.getAttribute('data-id'));
                    updateEventStatus(eventId, 'rejected');
                });
            });
        }

        // Display participants
        function displayParticipants() {
            // Populate event selectors
            const eventSelect = document.getElementById('event-select');
            const attendanceEvent = document.getElementById('attendance-event');
            const certificateEvent = document.getElementById('certificate-event');
            
            eventSelect.innerHTML = '<option value="">All Events</option>';
            attendanceEvent.innerHTML = '<option value="">Select Event</option>';
            certificateEvent.innerHTML = '<option value="">Select Event</option>';
            
            state.events.forEach(event => {
                if (event.status === 'approved') {
                    const option = `<option value="${event.id}">${event.title}</option>`;
                    eventSelect.innerHTML += option;
                    attendanceEvent.innerHTML += option;
                    certificateEvent.innerHTML += option;
                }
            });
            
            // Display participants table
            const tableBody = document.getElementById('participants-table-body');
            tableBody.innerHTML = '';
            
            state.participants.forEach(participant => {
                const event = state.events.find(e => e.id === participant.eventId);
                const row = document.createElement('tr');
                
                row.innerHTML = `
                    <td>${participant.name}</td>
                    <td>${participant.email}</td>
                    <td>${participant.department.charAt(0).toUpperCase() + participant.department.slice(1)}</td>
                    <td>${event ? event.title : 'N/A'}</td>
                    <td>${participant.registrationDate}</td>
                    <td><span class="status-badge status-approved">${participant.status}</span></td>
                `;
                
                tableBody.appendChild(row);
            });
            
            // Set up attendance method toggle
            const attendanceMethod = document.getElementById('attendance-method');
            const qrSection = document.getElementById('qr-section');
            const manualAttendance = document.getElementById('manual-attendance');
            
            attendanceMethod.addEventListener('change', function() {
                if (this.value === 'qr') {
                    qrSection.classList.remove('hidden');
                    manualAttendance.classList.add('hidden');
                } else {
                    qrSection.classList.add('hidden');
                    manualAttendance.classList.remove('hidden');
                }
            });
            
            // Initialize with QR method
            attendanceMethod.dispatchEvent(new Event('change'));
        }

        // Display resources
        function displayResources() {
            const resourcesGrid = document.getElementById('resources-grid');
            resourcesGrid.innerHTML = '';
            
            state.resources.forEach(resource => {
                const resourceCard = document.createElement('div');
                resourceCard.className = 'resource-card';
                
                const available = resource.available > 0;
                
                resourceCard.innerHTML = `
                    <div class="resource-header">
                        <div class="resource-name">${resource.name}</div>
                        <div class="resource-status ${available ? 'available' : 'booked'}">
                            ${available ? 'Available' : 'Booked'}
                        </div>
                    </div>
                    <div class="resource-details">
                        <div><strong>Type:</strong> ${resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}</div>
                        <div><strong>Quantity:</strong> ${resource.quantity}</div>
                        <div><strong>Available:</strong> ${resource.available}</div>
                        <div><strong>Description:</strong> ${resource.description}</div>
                    </div>
                    <div class="resource-actions">
                        <button class="btn btn-primary btn-sm" ${!available ? 'disabled' : ''}>Book Resource</button>
                    </div>
                `;
                
                resourcesGrid.appendChild(resourceCard);
            });
        }

        // Display feedback
        function displayFeedback() {
            const feedbackContainer = document.getElementById('feedback-container');
            feedbackContainer.innerHTML = '';
            
            // Show past events that user participated in
            const pastEvents = state.events.filter(event => {
                const eventDate = new Date(event.date);
                return eventDate < new Date() && 
                       event.status === 'approved' && 
                       event.participants.includes(state.currentUser) &&
                       !state.feedback.some(f => f.eventId === event.id && f.userId === state.currentUser);
            });
            
            if (pastEvents.length === 0) {
                feedbackContainer.innerHTML = '<div class="card text-center">No events available for feedback</div>';
                return;
            }
            
            pastEvents.forEach(event => {
                const feedbackCard = document.createElement('div');
                feedbackCard.className = 'card mb-20';
                
                const eventDate = new Date(event.date).toLocaleDateString();
                
                feedbackCard.innerHTML = `
                    <h3 class="card-title">${event.title}</h3>
                    <p><strong>Date:</strong> ${eventDate}</p>
                    <p><strong>Venue:</strong> ${event.venue}</p>
                    <p>${event.description}</p>
                    
                    <form class="feedback-form mt-20" data-event-id="${event.id}">
                        <div class="form-group">
                            <label>How would you rate this event?</label>
                            <div style="display: flex; gap: 15px; margin-top: 10px;">
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="rating-${event.id}" value="1" required> 1 (Poor)
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="rating-${event.id}" value="2"> 2 (Fair)
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="rating-${event.id}" value="3"> 3 (Good)
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="rating-${event.id}" value="4"> 4 (Very Good)
                                </label>
                                <label style="display: flex; align-items: center; gap: 5px;">
                                    <input type="radio" name="rating-${event.id}" value="5"> 5 (Excellent)
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="comments-${event.id}">Comments/Suggestions</label>
                            <textarea id="comments-${event.id}" class="form-control" placeholder="Share your thoughts about the event..."></textarea>
                        </div>
                        
                        <button type="submit" class="btn btn-success">Submit Feedback</button>
                    </form>
                `;
                
                feedbackContainer.appendChild(feedbackCard);
            });
            
            // Add event listeners to feedback forms
            document.querySelectorAll('.feedback-form').forEach(form => {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const eventId = parseInt(this.getAttribute('data-event-id'));
                    const rating = this.querySelector('input[type="radio"]:checked').value;
                    const comments = this.querySelector('textarea').value;
                    
                    submitFeedback(eventId, rating, comments);
                });
            });
            
            // Populate feedback event selector
            const feedbackEventSelect = document.getElementById('feedback-event-select');
            feedbackEventSelect.innerHTML = '<option value="">Select Event</option>';
            
            state.events.forEach(event => {
                if (event.status === 'approved') {
                    feedbackEventSelect.innerHTML += `<option value="${event.id}">${event.title}</option>`;
                }
            });
            
            // Set up feedback results display
            feedbackEventSelect.addEventListener('change', function() {
                const eventId = parseInt(this.value);
                displayFeedbackResults(eventId);
            });
        }

        // Display feedback results
        function displayFeedbackResults(eventId) {
            const feedbackResults = document.getElementById('feedback-results');
            
            if (!eventId) {
                feedbackResults.innerHTML = '<p>Please select an event to view feedback.</p>';
                return;
            }
            
            const eventFeedback = state.feedback.filter(f => f.eventId === eventId);
            
            if (eventFeedback.length === 0) {
                feedbackResults.innerHTML = '<p>No feedback available for this event.</p>';
                return;
            }
            
            let resultsHTML = `<h4>Feedback Summary (${eventFeedback.length} responses)</h4>`;
            
            // Calculate average rating
            const avgRating = eventFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0) / eventFeedback.length;
            resultsHTML += `<p><strong>Average Rating:</strong> ${avgRating.toFixed(1)}/5</p>`;
            
            // Show individual feedback
            resultsHTML += '<div class="mt-20">';
            eventFeedback.forEach(feedback => {
                const user = state.users.find(u => u.email.includes(feedback.userId.split('_')[0]));
                const userName = user ? user.name : feedback.userId;
                
                resultsHTML += `
                    <div class="card mb-10">
                        <div class="card-header">
                            <strong>${userName}</strong>
                            <span>Rating: ${feedback.rating}/5</span>
                        </div>
                        <p>${feedback.comment}</p>
                        <small>Submitted on: ${feedback.submittedAt}</small>
                    </div>
                `;
            });
            resultsHTML += '</div>';
            
            feedbackResults.innerHTML = resultsHTML;
        }

        // Display reports
        function displayReports() {
            // This would typically generate charts and reports based on event data
            // For this demo, we'll just initialize the charts
            initReportCharts();
        }

        // Display users (admin only)
        function displayUsers() {
            const tableBody = document.getElementById('users-table-body');
            tableBody.innerHTML = '';
            
            state.users.forEach(user => {
                const row = document.createElement('tr');
                const statusClass = user.status === 'active' ? 'status-approved' : 'status-pending';
                
                row.innerHTML = `
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</td>
                    <td>${user.department.charAt(0).toUpperCase() + user.department.slice(1)}</td>
                    <td><span class="status-badge ${statusClass}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
                    <td>${user.lastLogin}</td>
                    <td>
                        <button class="btn btn-outline btn-sm edit-user-btn" data-id="${user.id}">Edit</button>
                        <button class="btn btn-danger btn-sm delete-user-btn" data-id="${user.id}">Delete</button>
                    </td>
                `;
                
                tableBody.appendChild(row);
            });
        }

        // Initialize charts
        function initCharts() {
            // Events chart for dashboard
            const eventsCtx = document.getElementById('eventsChart').getContext('2d');
            const eventsChart = new Chart(eventsCtx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Events Created',
                        data: [12, 19, 8, 15, 12, 17],
                        backgroundColor: 'rgba(45, 116, 218, 0.7)',
                        borderColor: 'rgba(45, 116, 218, 1)',
                        borderWidth: 1
                    }, {
                        label: 'Events Approved',
                        data: [10, 15, 6, 12, 10, 14],
                        backgroundColor: 'rgba(56, 161, 105, 0.7)',
                        borderColor: 'rgba(56, 161, 105, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
            
            // Feedback chart
            const feedbackCtx = document.getElementById('feedbackChart').getContext('2d');
            const feedbackChart = new Chart(feedbackCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Excellent (5)', 'Very Good (4)', 'Good (3)', 'Fair (2)', 'Poor (1)'],
                    datasets: [{
                        data: [12, 19, 8, 3, 2],
                        backgroundColor: [
                            'rgba(56, 161, 105, 0.7)',
                            'rgba(45, 116, 218, 0.7)',
                            'rgba(214, 158, 46, 0.7)',
                            'rgba(229, 62, 62, 0.7)',
                            'rgba(160, 174, 192, 0.7)'
                        ]
                    }]
                },
                options: {
                    responsive: true
                }
            });
        }

        // Initialize report charts
        function initReportCharts() {
            // Event statistics chart
            const eventStatsCtx = document.getElementById('eventStatsChart').getContext('2d');
            const eventStatsChart = new Chart(eventStatsCtx, {
                type: 'bar',
                data: {
                    labels: ['Academic', 'Cultural', 'Sports', 'Workshop', 'Seminar'],
                    datasets: [{
                        label: 'Events by Category',
                        data: [15, 10, 8, 12, 7],
                        backgroundColor: 'rgba(45, 116, 218, 0.7)'
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
            
            // Attendance chart
            const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
            const attendanceChart = new Chart(attendanceCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Average Attendance',
                        data: [65, 70, 80, 75, 85, 90],
                        borderColor: 'rgba(56, 161, 105, 1)',
                        backgroundColor: 'rgba(56, 161, 105, 0.1)',
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100
                        }
                    }
                }
            });
            
            // Financial chart
            const financialCtx = document.getElementById('financialChart').getContext('2d');
            const financialChart = new Chart(financialCtx, {
                type: 'pie',
                data: {
                    labels: ['Event Budget', 'Sponsorships', 'Registration Fees', 'Miscellaneous'],
                    datasets: [{
                        data: [45, 25, 20, 10],
                        backgroundColor: [
                            'rgba(45, 116, 218, 0.7)',
                            'rgba(56, 161, 105, 0.7)',
                            'rgba(214, 158, 46, 0.7)',
                            'rgba(160, 174, 192, 0.7)'
                        ]
                    }]
                },
                options: {
                    responsive: true
                }
            });
        }

        // Set up modals
        function setupModals() {
            // Resource modal
            const addResourceBtn = document.getElementById('add-resource');
            const resourceModalClose = resourceModal.querySelector('.modal-close');
            const resourceForm = document.getElementById('resource-form');
            
            addResourceBtn.addEventListener('click', function() {
                resourceModal.classList.add('active');
            });
            
            resourceModalClose.addEventListener('click', function() {
                resourceModal.classList.remove('active');
            });
            
            resourceForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('resource-name').value;
                const type = document.getElementById('resource-type').value;
                const quantity = document.getElementById('resource-quantity').value;
                const description = document.getElementById('resource-description').value;
                
                // Add new resource
                const newResource = {
                    id: state.resources.length > 0 ? Math.max(...state.resources.map(r => r.id)) + 1 : 1,
                    name,
                    type,
                    quantity: parseInt(quantity),
                    available: parseInt(quantity),
                    description
                };
                
                state.resources.push(newResource);
                
                // Close modal and reset form
                resourceModal.classList.remove('active');
                resourceForm.reset();
                
                // Update resources display
                displayResources();
                
                alert('Resource added successfully!');
            });
            
            // User modal
            const addUserBtn = document.getElementById('add-user');
            const userModalClose = userModal.querySelector('.modal-close');
            const userForm = document.getElementById('user-form');
            
            addUserBtn.addEventListener('click', function() {
                userModal.classList.add('active');
            });
            
            userModalClose.addEventListener('click', function() {
                userModal.classList.remove('active');
            });
            
            userForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('new-user-name').value;
                const email = document.getElementById('new-user-email').value;
                const role = document.getElementById('new-user-role').value;
                const department = document.getElementById('new-user-department').value;
                const password = document.getElementById('new-user-password').value;
                
                // Add new user
                const newUser = {
                    id: state.users.length > 0 ? Math.max(...state.users.map(u => u.id)) + 1 : 1,
                    name,
                    email,
                    role,
                    department,
                    status: 'active',
                    lastLogin: new Date().toISOString().split('T')[0]
                };
                
                state.users.push(newUser);
                
                // Close modal and reset form
                userModal.classList.remove('active');
                userForm.reset();
                
                // Update users display
                displayUsers();
                
                alert('User added successfully!');
            });
            
            // Close modals when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === resourceModal) {
                    resourceModal.classList.remove('active');
                }
                if (e.target === userModal) {
                    userModal.classList.remove('active');
                }
            });
        }

        // Event creation form handler
        document.getElementById('event-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (state.currentRole !== 'staff' && state.currentRole !== 'admin') {
                alert('Only staff and administrators can create events');
                return;
            }
            
            const title = document.getElementById('event-title').value;
            const date = document.getElementById('event-date').value;
            const startTime = document.getElementById('event-start-time').value;
            const endTime = document.getElementById('event-end-time').value;
            const venue = document.getElementById('event-venue').value;
            const capacity = document.getElementById('event-capacity').value;
            const description = document.getElementById('event-description').value;
            const category = document.getElementById('event-category').value;
            const department = document.getElementById('event-department').value;
            const image = document.getElementById('event-image').value;
            const resources = Array.from(document.getElementById('event-resources').selectedOptions).map(option => option.value);
            
            // Check for venue conflicts
            const conflict = state.events.find(event => 
                event.date === date && 
                event.venue === venue && 
                event.status === 'approved' &&
                ((startTime >= event.startTime && startTime < event.endTime) ||
                 (endTime > event.startTime && endTime <= event.endTime) ||
                 (startTime <= event.startTime && endTime >= event.endTime))
            );
            
            if (conflict) {
                alert(`Venue conflict: ${conflict.title} is already scheduled at ${venue} on ${date} during ${conflict.startTime}-${conflict.endTime}`);
                return;
            }
            
            // Create new event
            const newEvent = {
                id: state.events.length > 0 ? Math.max(...state.events.map(e => e.id)) + 1 : 1,
                title,
                date,
                startTime,
                endTime,
                venue,
                capacity: capacity ? parseInt(capacity) : null,
                description,
                category,
                department,
                organizer: state.currentUser,
                status: state.currentRole === 'admin' ? 'approved' : 'pending',
                participants: [],
                image: image || null,
                resources
            };
            
            state.events.push(newEvent);
            
            // Show success message
            alert(`Event "${title}" has been ${state.currentRole === 'admin' ? 'created' : 'submitted for approval'}`);
            
            // Reset form
            this.reset();
            
            // Update dashboard
            updateDashboard();
            
            // Redirect to events page
            showPage('events');
        });

        // Register for an event
        function registerForEvent(eventId) {
            const event = state.events.find(e => e.id === eventId);
            
            if (!event) {
                alert('Event not found');
                return;
            }
            
            if (event.participants.includes(state.currentUser)) {
                alert('You are already registered for this event');
                return;
            }
            
            // Check capacity
            if (event.capacity && event.participants.length >= event.capacity) {
                alert('This event has reached its capacity. Registration is closed.');
                return;
            }
            
            event.participants.push(state.currentUser);
            
            // Add to participants list
            const user = state.users.find(u => u.email.includes(state.currentUser.split('_')[0]));
            if (user) {
                state.participants.push({
                    id: state.participants.length > 0 ? Math.max(...state.participants.map(p => p.id)) + 1 : 1,
                    name: user.name,
                    email: user.email,
                    department: user.department,
                    eventId: eventId,
                    registrationDate: new Date().toISOString().split('T')[0],
                    status: 'registered'
                });
            }
            
            // Show success message
            alert(`You have successfully registered for "${event.title}"`);
            
            // Update UI
            updateDashboard();
            if (document.getElementById('events').classList.contains('active')) {
                displayEvents();
            }
        }

        // Update event status (admin only)
        function updateEventStatus(eventId, status) {
            const event = state.events.find(e => e.id === eventId);
            
            if (!event) {
                alert('Event not found');
                return;
            }
            
            event.status = status;
            
            // Show confirmation
            alert(`Event "${event.title}" has been ${status}`);
            
            // Update UI
            updateDashboard();
            if (document.getElementById('approvals').classList.contains('active')) {
                displayApprovals();
            }
        }

        // Submit feedback for an event
        function submitFeedback(eventId, rating, comments) {
            // Add feedback to state
            state.feedback.push({
                id: state.feedback.length > 0 ? Math.max(...state.feedback.map(f => f.id)) + 1 : 1,
                eventId: eventId,
                userId: state.currentUser,
                rating: parseInt(rating),
                comment: comments,
                submittedAt: new Date().toISOString().split('T')[0]
            });
            
            // Show success message
            alert('Thank you for your feedback!');
            
            // Update UI
            updateDashboard();
            displayFeedback();
        }