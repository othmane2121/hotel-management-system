# Luxury Hotel Management System

A complete hotel management system with modern design, MySQL database integration, and secure admin panel for managing customer reservations and contact messages.

## Features

### Frontend
- **Modern Responsive Design**: Beautiful, mobile-first design with smooth animations
- **Homepage**: Hero section with hotel showcase and features
- **About Page**: Hotel history, team, awards, and gallery with real images
- **Room Reservation Form**: Complete booking form with validation
- **Contact Form**: Customer inquiry system
- **Navigation**: Smooth scrolling and mobile-friendly menu

### Backend
- **Express.js Server**: RESTful API with security middleware
- **MySQL Database**: Complete database schema with tables for reservations, contacts, and admin users
- **Authentication**: JWT-based secure admin authentication
- **Data Validation**: Server-side validation for all forms
- **Rate Limiting**: Protection against abuse
- **Security Headers**: Helmet.js for security

### Admin Panel
- **Secure Login**: Protected admin access with JWT tokens
- **Reservation Management**: View, update, and manage customer reservations
- **Contact Messages**: View and manage customer inquiries
- **Analytics Dashboard**: Statistics and overview (placeholder for future enhancements)
- **Real-time Updates**: Auto-refresh and live data updates

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, helmet, express-rate-limit
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Playfair Display, Inter)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hotel-management-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup
1. Create a MySQL database named `hotel_management`
2. Update database credentials in the server.js file or create a `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hotel_management
JWT_SECRET=your-super-secret-jwt-key
PORT=3000
```

### 4. Start the Application
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

**Important**: Change these credentials in production!

## Project Structure

```
hotel-management-system/
├── public/
│   ├── index.html          # Homepage
│   ├── about.html          # About page
│   ├── admin.html          # Admin panel
│   ├── styles.css          # Main stylesheet
│   ├── admin-styles.css    # Admin panel styles
│   ├── script.js           # Frontend JavaScript
│   └── admin-script.js     # Admin panel JavaScript
├── server.js               # Express server
├── package.json            # Dependencies
└── README.md              # This file
```

## Database Schema

### Tables Created Automatically:

1. **reservations**
   - id, first_name, last_name, email, phone
   - check_in, check_out, guests, room_type
   - special_requests, status, created_at

2. **contact_messages**
   - id, name, email, message, created_at

3. **admin_users**
   - id, username, password, created_at

## API Endpoints

### Public Endpoints
- `POST /api/reservations` - Submit reservation
- `POST /api/contact` - Submit contact message

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/reservations` - Get all reservations
- `PUT /api/admin/reservations/:id` - Update reservation status
- `GET /api/admin/contact-messages` - Get all contact messages

## Features in Detail

### Reservation System
- Real-time form validation
- Date validation (no past dates)
- Room type selection with dynamic pricing display
- Special requests handling
- Email and phone validation

### Admin Panel Features
- Secure authentication with JWT
- Real-time statistics dashboard
- Reservation status management
- Contact message viewing
- Responsive design for mobile devices
- Auto-refresh functionality
- Keyboard shortcuts (Ctrl+1,2,3 for tabs)

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- Input validation and sanitization
- CORS protection
- Security headers with Helmet

## Customization

### Adding New Room Types
1. Update the room type enum in the database schema
2. Add new room cards in `index.html`
3. Update the room type options in the reservation form
4. Add corresponding validation in the backend

### Styling Customization
- Main styles: `public/styles.css`
- Admin styles: `public/admin-styles.css`
- Color scheme can be changed by updating CSS custom properties
- Fonts can be changed in the HTML head section

### Adding New Features
- New API endpoints can be added to `server.js`
- Frontend functionality in `public/script.js`
- Admin features in `public/admin-script.js`

## Production Deployment

### Environment Variables
Create a `.env` file with production values:
```env
DB_HOST=your-production-db-host
DB_USER=your-production-db-user
DB_PASSWORD=your-secure-password
DB_NAME=hotel_management
JWT_SECRET=your-very-secure-jwt-secret
PORT=3000
NODE_ENV=production
```

### Security Checklist
- [ ] Change default admin credentials
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Set up proper database permissions
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Regular security updates

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Note**: This is a complete hotel management system ready for production use with proper security measures and modern design principles.
