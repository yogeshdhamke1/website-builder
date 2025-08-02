# Modern Website Builder - Next.js Edition

🚀 **Live Demo:** [Website Builder](https://github.com/yogeshdhamke1/website-builder)

A full-stack drag-and-drop website builder with Next.js, Node.js, and MySQL.

## 🚀 Quick Start

**Just run the batch file:**
```bash
start.bat
```

The batch file will:
- Check Node.js installation
- Start XAMPP MySQL if needed
- Install all dependencies
- Setup database
- Start both frontend and backend servers

## 🛠️ Manual Setup

1. **Prerequisites:**
   - Node.js 18+ installed
   - XAMPP with MySQL running
   - MySQL database named `website_builder`

2. **Install Dependencies:**
   ```bash
   npm run install-all
   ```

3. **Setup Database:**
   ```bash
   cd backend
   npm run db:generate
   npm run db:push
   ```

4. **Start Development:**
   ```bash
   npm run dev
   ```

## 🌟 Features

✅ **Next.js 14** - Latest React framework with App Router  
✅ **Drag & Drop** - Intuitive component placement  
✅ **Real-time Editing** - Inline text editing  
✅ **Responsive Design** - Mobile-first with Tailwind CSS  
✅ **MySQL Database** - Persistent data storage  
✅ **TypeScript** - Full type safety  
✅ **SEO Optimized** - Built-in Next.js SEO features  

## 🎨 Component Library

- 📝 **Text** - Editable text with size options
- 🖼️ **Images** - Responsive images with alt text
- 🔘 **Buttons** - Customizable call-to-action buttons
- 📦 **Containers** - Layout containers
- 🎯 **Hero Sections** - Full-width banners
- 🃏 **Cards** - Content cards

## 🏗️ Tech Stack

**Frontend:**
- Next.js 14 with App Router
- React 18 + TypeScript
- Tailwind CSS
- React DnD for drag-and-drop

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM with MySQL
- File upload with Multer + Sharp

## 📁 Project Structure

```
website-builder/
├── start.bat              # Quick start script
├── backend/
│   ├── src/
│   │   ├── controllers/    # API controllers
│   │   ├── routes/         # Express routes
│   │   └── index.ts        # Server entry
│   └── prisma/
│       └── schema.prisma   # Database schema
├── frontend/
│   ├── app/                # Next.js App Router
│   ├── components/         # React components
│   ├── lib/                # Utilities & API
│   └── types/              # TypeScript types
└── package.json            # Root package
```

## 🔧 Usage

1. **Run `start.bat`** - Starts everything automatically
2. **Create Website** - Click "Create Website" on dashboard
3. **Add Components** - Drag from sidebar to canvas
4. **Edit Content** - Double-click text to edit
5. **Customize** - Use property panel for styling
6. **Auto-save** - Changes saved automatically

## 🌐 Access Points

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** MySQL on localhost:3306

## 🚀 Production Deployment

1. Build frontend: `cd frontend && npm run build`
2. Build backend: `cd backend && npm run build`
3. Set production environment variables
4. Deploy to your hosting platform

## 📝 Environment Variables

Create `backend/.env`:
```
DATABASE_URL="mysql://root:@localhost:3306/website_builder"
PORT=5000
NODE_ENV=development
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request

## 📄 License

MIT License - see LICENSE file for details