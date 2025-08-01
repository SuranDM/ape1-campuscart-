# CampusCart

## Overview

CampusCart is a student-focused e-commerce platform designed to provide smart deals on essential student products. The application features a modern shopping experience with cart and wishlist functionality, WhatsApp integration for order processing, and targets university students in Sri Lanka with affordable study materials, electronics, and accessories.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static Website**: Built with vanilla HTML, CSS, and JavaScript for simplicity and fast loading
- **Single Page Application**: Uses hash-based navigation for smooth user experience
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox for product layouts
- **Component-Based Structure**: Modular CSS classes and JavaScript functions for maintainability

### Design Patterns
- **Data-Driven Rendering**: Products are stored as JavaScript objects and dynamically rendered to the DOM
- **Icon-Based Product Display**: Uses emoji icons for visual appeal and reduced image loading overhead
- **Sticky Navigation**: Fixed header navigation with cart/wishlist counters for consistent access
- **Sidebar UI Pattern**: Slide-in cart and wishlist panels with overlay for focused interaction
- **State Management**: Local storage integration for persistent shopping experience

### User Interface Design
- **Color Scheme**: Blue primary (#4a9eff) with green accents (#52c41a) and pink wishlist (#ff6b9d)
- **Typography**: System fonts for optimal performance and readability
- **Grid Layout**: Responsive product grid that adapts to different screen sizes
- **Minimal UI**: Clean, distraction-free interface focused on product discovery and shopping actions
- **Interactive Elements**: Smooth animations, hover effects, and real-time notifications

### E-commerce Features
- **Shopping Cart**: Full cart functionality with quantity controls, item management, and total calculation
- **Wishlist System**: Save-for-later functionality with easy cart transfer capabilities
- **Local Storage**: Client-side data persistence for cart and wishlist across browser sessions
- **Real-time Updates**: Dynamic UI updates with item counts and notifications

### Order Processing Strategy
- **WhatsApp Integration**: Checkout via WhatsApp with formatted order messages including all cart items
- **Pre-formatted Messages**: Automated message generation with complete order details and totals
- **Cart-to-WhatsApp Flow**: Streamlined checkout process from cart review to WhatsApp order

## External Dependencies

### Communication Services
- **WhatsApp Business**: Primary channel for customer inquiries and order processing
- **Contact Integration**: Email and phone contact methods for customer support

### Technical Dependencies
- **Modern Web Browsers**: Relies on ES6+ JavaScript features, CSS Grid support, and Local Storage API
- **Mobile Compatibility**: Responsive design targeting smartphone users with touch-friendly interactions
- **Local Storage**: Browser-based data persistence for cart and wishlist functionality

### Potential Future Integrations
- **Payment Gateways**: Setup ready for Sri Lankan payment processors
- **Inventory Management**: Structure supports database integration for product management
- **Analytics Platforms**: Clean markup ready for tracking implementation