# Smart Hostel Service & Maintenance Management System

A modern React-based frontend application for managing hostel complaints and maintenance requests.

## Features

### Student Portal
- Raise complaints with category selection
- Track complaint status in real-time
- View complaint history
- Filter complaints by status

### Warden Portal
- View all complaints
- Assign maintenance staff
- Update complaint status
- Dashboard analytics
- Filter by category and status

### Maintenance Staff Portal
- View assigned tasks
- Update work status
- Add completion notes
- Track work progress

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

**Student:**
- Email: student@hostel.com
- Password: student123
- Role: Student

**Warden:**
- Email: warden@hostel.com
- Password: warden123
- Role: Warden

**Maintenance Staff:**
- Email: staff@hostel.com
- Password: staff123
- Role: Maintenance Staff

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.js
│   └── ComplaintCard.js
├── pages/              # Page components
│   └── Login.js
├── dashboards/         # Role-based dashboards
│   ├── StudentDashboard.js
│   ├── WardenDashboard.js
│   └── MaintenanceDashboard.js
├── utils/              # Utilities and mock data
│   └── mockData.js
├── styles/             # CSS files
│   ├── App.css
│   ├── Login.css
│   ├── Dashboard.css
│   ├── Header.css
│   └── ComplaintCard.css
├── App.js              # Main app component
└── index.js            # Entry point
```

## Technologies Used

- React 18
- React Router DOM 6
- CSS3 (Flexbox & Grid)
- Mock Data (No backend required)

## Future Enhancements

- Backend API integration
- Real-time notifications
- Image upload functionality
- Advanced analytics
- Email notifications
- Mobile app version
