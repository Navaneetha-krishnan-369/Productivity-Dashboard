# Civic App - Smart City Issue Reporting System

A comprehensive civic issue reporting system with a mobile-first citizen app and an administrative dashboard for city management.

## 🌟 Features

### Citizen App (Mobile-First)
- **Quick Issue Reporting**: Take photos and report civic issues instantly
- **Category Selection**: Pre-defined categories (Potholes, Streetlights, Garbage, Water, Road, Other)
- **Auto-Location Tagging**: Automatic GPS location capture
- **Real-time Tracking**: Track the progress of your reports
- **Dark Theme**: Beautiful black-blue dark theme
- **Responsive Design**: Optimized for mobile devices

### Admin Dashboard
- **Live Map View**: Interactive map showing all reported issues
- **Real-time Updates**: Live updates via WebSocket
- **Report Management**: Assign, track, and resolve reports
- **Analytics Dashboard**: Statistics and insights
- **Filter System**: Filter reports by status and category
- **Dark Theme**: Professional dark interface

### Backend Features
- **RESTful API**: Complete API for all operations
- **Real-time Communication**: WebSocket support for live updates
- **Image Upload**: Cloudinary integration for photo storage
- **Authentication**: JWT-based authentication
- **Database**: MongoDB for data persistence
- **Rate Limiting**: API protection against abuse

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd civic-app
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install

   # Admin Frontend
   cd ../frontend-admin
   npm install

   # User Frontend
   cd ../frontend-user
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the `backend` directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/civic-app

   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

   # Cloudinary (for image uploads)
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret

   # Server
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the applications**
   
   In separate terminals:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Admin Frontend
   cd frontend-admin
   npm run dev

   # Terminal 3 - User Frontend
   cd frontend-user
   npm run dev
   ```

5. **Access the applications**
   - **User App**: http://localhost:5173
   - **Admin Dashboard**: http://localhost:5174
   - **Backend API**: http://localhost:5000

## 📱 Usage

### For Citizens
1. Open the user app
2. Choose "Continue as Guest" or create an account
3. Select issue type or use "Quick Report"
4. Take a photo of the issue
5. Confirm location and details
6. Submit the report
7. Track progress in "My Reports"

### For Administrators
1. Open the admin dashboard
2. View the live map with all reports
3. Click on reports to view details
4. Assign reports to departments
5. Update status (Assigned/Resolved)
6. Monitor analytics and statistics

## 🛠️ Technical Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **Socket.io** for real-time communication
- **JWT** for authentication
- **Cloudinary** for image storage
- **Multer** for file uploads
- **Joi** for validation

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Socket.io Client** for real-time updates
- **React Leaflet** for maps (admin)

### Key Features Implemented
- ✅ Mobile-first responsive design
- ✅ Dark theme (black-blue)
- ✅ Real-time updates via WebSocket
- ✅ Image upload and storage
- ✅ GPS location capture
- ✅ Report tracking and status updates
- ✅ Interactive admin dashboard
- ✅ Live map integration
- ✅ Authentication system
- ✅ API rate limiting
- ✅ Error handling and validation

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/guest` - Guest login
- `POST /api/auth/logout` - Logout

### Reports
- `POST /api/reports` - Create new report
- `GET /api/reports` - Get all reports (admin)
- `GET /api/reports/:userId` - Get user's reports
- `PATCH /api/reports/:id` - Update report status

### Health Check
- `GET /health` - API health status

## 🎨 UI/UX Features

### Design System
- **Color Palette**: Black-blue dark theme with primary blue accents
- **Typography**: Clean, readable fonts
- **Icons**: Emoji-based icons for better accessibility
- **Spacing**: Consistent spacing using Tailwind CSS
- **Animations**: Smooth transitions and hover effects

### Mobile Optimization
- Touch-friendly interface
- Large tap targets
- Swipe gestures
- Camera integration
- GPS location services

## 🔒 Security Features

- JWT-based authentication
- API rate limiting
- Input validation with Joi
- CORS protection
- File upload validation
- Secure cookie handling

## 📊 Analytics & Monitoring

The admin dashboard provides:
- Total reports count
- Status breakdown (Pending, Assigned, Resolved)
- Real-time map view
- Report filtering and search
- Assignment tracking

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure Cloudinary credentials
3. Set environment variables
4. Deploy to platforms like Heroku, Railway, or Vercel

### Frontend Deployment
1. Build the applications:
   ```bash
   npm run build
   ```
2. Deploy to platforms like Vercel, Netlify, or GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🔮 Future Enhancements

- Push notifications
- Email notifications
- Advanced analytics
- Department-specific dashboards
- Mobile app (React Native)
- AI-powered issue categorization
- Integration with city management systems

---

**Built with ❤️ for better civic engagement and city management**

"# Productivity-Dashboard" 
