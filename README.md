# Caman - Fabric Type Analysis & Clothing Care Recommendations
**Language:** English | [Bahasa Indonesia](README-IND.md)

**Caman** is a *mobile-first* web application (specifically designed for comfortable viewing on smartphone screens) that helps users care for their clothes properly. Powered by **artificial intelligence (AI)** from **Google Teachable Machine** and **TensorFlow.js**, Caman identifies fabric types from a single photo and immediately provides washing, drying, and ironing instructions tailored to each fabric's characteristics.

This website is built using standard web technologies (**HTML, CSS, and JavaScript**) without requiring a complex backend server, as the entire AI image analysis process runs directly in the user's browser.

## Key Features

* **AI-Powered Fabric Scanning:** Users can upload clothing photos from their gallery or take a picture directly using their phone's rear camera (`capture="environment"`). The AI automatically identifies the fabric type along with its confidence score.

* **Comprehensive Care Recommendations:** Once a fabric is detected, the system displays detailed guidance divided into three main categories: **Washing**, **Drying**, and **Ironing**, plus general clothing care tips.

* **Image Accuracy Validation:** If the uploaded photo is unclear or the AI confidence score falls below **60%**, the system prompts the user to retake the photo in better lighting.

* **Fabric Type Educational Catalog:** Provides concise information about the five fabric categories supported by the system: **Cotton**, **Polyester**, **Wool**, **Viscose**, and **Cotton-Polyester (Drill)**.

* **Responsive Sidebar Navigation:** A clean slide-out menu designed for easy one-handed reach on mobile screens, complete with a dark overlay for smooth navigation between pages.

## Available Pages

The Caman website consists of **4 interconnected main pages**:

1. **Home (`index.html`)**
   The landing page introducing Caman's core purpose. It features a social proof section (user avatar icons), the main headline, a short description, and two Call-to-Action (CTA) buttons: **Mulai Sekarang!** (links to the Scan page) and **Pelajari Cara Kerjanya** (links to the How It Works page).

2. **Scan (`scan.html`)**
   The core page where users scan their clothing. Users can tap **Jelajahi** (to pick a photo from the gallery) or **Ambil Foto** (to open the camera). Once the photo appears in the preview box, clicking **Analisis Sekarang** processes the image and displays the result card along with an **Analisis Lainnya** button to scan another item.

3. **How It Works (`cara_kerja.html`)**
   A guide page displaying 3 examples of good photos, a brief explanation of Caman, and 6 sequential steps on how to use the website. At the bottom, a **Pelajari Jenis Kain** button directs users to the Fabric Types page.

4. **Fabric Types (`jenis_kain.html`)**
   A reference page listing the 5 fabric materials that Caman can scan. Each fabric is presented in its own card describing its fiber properties and common everyday clothing uses.

## How It Works

The workflow of Caman—from user interaction to behind-the-scenes AI processing—follows 6 simple steps:

1. **Open the Scan Page:** Users navigate to `scan.html` via the Home page button or the sidebar navigation menu.

2. **Select or Capture a Photo:** Users upload a clothing image (JPG/PNG) from their gallery or capture the fabric texture directly with their camera.

3. **Preview & Click Analyze:** The image is displayed in the on-screen preview box. When the user taps **Analisis Sekarang**, JavaScript loads the AI model from Teachable Machine.

4. **AI Prediction Process:** The AI model analyzes visual patterns in the photo and generates probability scores for each fabric category. The system sorts the results from highest to lowest probability.

5. **Confidence Threshold Check:** The system checks whether the highest prediction confidence reaches at least **60%**. If it falls below this threshold, the user is asked to retake the photo with brighter lighting.

6. **Display Care Recommendations:** If it passes the threshold, the system matches the detected fabric label with the local database in `js/scan.js`, then displays the fabric name, AI confidence percentage, and complete care instructions on screen.

## Project Folder Structure

```text
├── index.html          # Home page
├── scan.html           # AI scanning page
├── cara_kerja.html     # How It Works guide page
├── jenis_kain.html     # Fabric Types catalog page
├── css/
│   ├── global.css      # Color variables, typography, & mobile layout
│   ├── side_nav.css    # Sticky header & sidebar navigation styling
│   ├── beranda.css     # Home page styling
│   ├── scan.css        # Scan page styling
│   ├── cara_kerja.css  # How It Works page styling
│   └── jenis_kain.css  # Fabric Types page styling
├── js/
│   ├── nav.js          # Sidebar open/close interaction logic
│   └── scan.js         # Teachable Machine AI & fabric database logic
└── images/             # Sample photos & avatar assets
```

## Technologies Used

* **HTML5 & CSS3** (Google Fonts: *Plus Jakarta Sans*, Icons: *Material Symbols Outlined*)
* **JavaScript (Vanilla)**
* **TensorFlow.js** & **Google Teachable Machine Image Model**