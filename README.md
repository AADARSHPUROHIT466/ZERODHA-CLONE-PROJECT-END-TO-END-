# 📈 Kite by Zerodha - Trading Platform Clone

A comprehensive, full-featured clone of Zerodha's Kite trading platform built with modern web technologies. This project demonstrates proficiency in React, TypeScript, and modern front-end development practices.

![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=flat-square&logo=vite)

---

## 🚀 Live Demo

[View Live Demo](#) *(Add your deployed URL here)*

---

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Key Implementations](#-key-implementations)
- [Learning Outcomes](#-learning-outcomes)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## ✨ Features

### 🔐 Authentication
- Clean, professional login interface with Zerodha-style branding
- User ID and password validation with show/hide toggle
- Loading states and error handling
- Protected routes with authentication context

### 📊 Dashboard
- Welcome section with personalized greeting
- Real-time stats cards (Available Margin, Portfolio Value, P&L)
- Interactive NIFTY 50 and SENSEX charts with area graphs
- Selected stock details with Buy/Sell functionality
- Holdings preview with quick navigation

### 💼 Holdings Management
- Complete holdings table with detailed stock information
- Portfolio distribution visualization with pie charts
- Search and sort functionality
- Real-time P&L calculations
- Day change tracking

### 📈 Positions Tracking
- Open/Closed positions tabs
- Long/Short position indicators
- Real-time M2M (Mark to Market) display
- Add/Exit position actions
- Product type labels (MIS, CNC, NRML)

### 📋 Order Management
- Order history with status filtering (Pending/Executed/All)
- Order status indicators with icons
- Modify/Cancel actions for pending orders
- Multiple order types support (Market, Limit, SL, SL-M)

### 💰 Funds Management
- Available margin, used margin, cash balance display
- Equity and Commodity margin breakdown
- Add Funds modal with payment options
- Recent transactions history
- Withdraw functionality

### 📄 Reports Generation
- Multiple report types (Tradebook, P&L, Ledger, Holdings, Contract Notes, Tax P&L)
- Date range and segment filters
- Export/Download functionality
- Trade summary statistics

### 🎯 Watchlist
- Multiple watchlists with tabs
- Real-time stock search
- Quick Buy/Sell buttons on hover
- Price and percentage change display
- Add/Remove stocks functionality

### 🛒 Order Placement
- Full-featured order modal
- Product types (CNC, MIS, NRML)
- Order types (Limit, Market, SL, SL-M)
- Margin requirement calculation
- Order confirmation feedback

---

## 📸 Screenshots

### Login Page
```
Professional login interface with Zerodha branding
- User ID and Password inputs
- Show/Hide password toggle
- Secure login indicators
```

### Dashboard
```
Overview of portfolio performance
- Market indices (NIFTY, SENSEX)
- Interactive charts
- Holdings preview
```

### Holdings
```
Detailed portfolio view
- Stock-wise breakdown
- P&L tracking
- Distribution chart
```

### Order Modal
```
Order placement interface
- Product type selection
- Order type options
- Real-time calculations
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Library |
| **TypeScript** | Type Safety |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS 4** | Styling |
| **React Router DOM** | Navigation & Routing |
| **Recharts** | Data Visualization |
| **Lucide React** | Icon Library |
| **Context API** | State Management |

---

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/zerodha-kite-clone.git
   cd zerodha-kite-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Demo Credentials

The application uses mock authentication. You can log in with any User ID and Password.

---

## 📁 Project Structure

```
zerodha-kite-clone/
├── public/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Sidebar.tsx      # Side navigation
│   │   ├── Watchlist.tsx    # Stock watchlist panel
│   │   └── OrderModal.tsx   # Order placement modal
│   │
│   ├── context/             # React Context providers
│   │   └── AuthContext.tsx  # Authentication state
│   │
│   ├── data/                # Mock data
│   │   └── mockData.ts      # Sample stocks, holdings, orders
│   │
│   ├── layouts/             # Layout components
│   │   └── DashboardLayout.tsx
│   │
│   ├── pages/               # Page components
│   │   ├── LoginPage.tsx    # Login screen
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── Holdings.tsx     # Holdings page
│   │   ├── Positions.tsx    # Positions page
│   │   ├── Orders.tsx       # Orders page
│   │   ├── Funds.tsx        # Funds management
│   │   └── Reports.tsx      # Reports generation
│   │
│   ├── types/               # TypeScript interfaces
│   │   └── index.ts         # Type definitions
│   │
│   ├── utils/               # Utility functions
│   │   └── cn.ts            # Class name merger
│   │
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🔑 Key Implementations

### 1. Authentication Flow
```typescript
// Context-based authentication with protected routes
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Protected Route wrapper component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
};
```

### 2. State Management
- **Context API** for global authentication state
- **Local state** for component-specific data
- **Props drilling** minimized through context

### 3. Routing Architecture
- React Router v6+ with nested routes
- Protected routes with authentication guards
- Layout routes for consistent UI structure

### 4. Data Visualization
- Recharts for interactive charts
- Area charts for market indices
- Pie charts for portfolio distribution

### 5. Responsive Design
- Mobile-first approach with Tailwind CSS
- Adaptive layouts for different screen sizes
- Collapsible sidebar for smaller screens

---

## 📚 Learning Outcomes

This project demonstrates proficiency in:

- ✅ **React Fundamentals** - Components, hooks, props, state
- ✅ **TypeScript** - Type safety, interfaces, generics
- ✅ **React Router** - SPA navigation, protected routes, nested layouts
- ✅ **Context API** - Global state management
- ✅ **Tailwind CSS** - Utility-first styling, responsive design
- ✅ **Data Visualization** - Charts, graphs with Recharts
- ✅ **Component Architecture** - Reusable, modular components
- ✅ **Form Handling** - Controlled inputs, validation
- ✅ **UI/UX Design** - Clean, professional interface
- ✅ **Code Organization** - Clean folder structure, separation of concerns

---

## 🔮 Future Enhancements

- [ ] Real-time stock data integration via WebSocket
- [ ] Backend API integration (Node.js/Express)
- [ ] User registration and profile management
- [ ] Advanced charting with candlestick charts
- [ ] Options chain viewer
- [ ] Portfolio analytics and insights
- [ ] Dark mode theme
- [ ] Mobile app version (React Native)
- [ ] Unit and integration tests (Jest, RTL)
- [ ] E2E testing (Cypress/Playwright)
- [ ] PWA support for offline access
- [ ] Real-time notifications

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Design inspired by [Zerodha Kite](https://kite.zerodha.com/)
- Icons by [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)

---

## ⚠️ Disclaimer

This is a **portfolio/educational project** and is not affiliated with, endorsed by, or connected to Zerodha Broking Ltd in any way. This project is created solely for learning purposes and to demonstrate front-end development skills. No real trading functionality is implemented.

---

<p align="center">
  Made with ❤️ for learning and portfolio purposes
</p>

<p align="center">
  ⭐ Star this repo if you find it helpful!
</p>
