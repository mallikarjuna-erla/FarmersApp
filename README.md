# FarmerApp

A full-stack farming companion web application with a responsive HTML/CSS/JavaScript frontend and a Java Spring Boot + Maven REST backend.

## Project Structure

```text
FarmerApp/
├── .vscode/
│   ├── extensions.json
│   └── launch.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── backend/
    ├── pom.xml
    └── src/
        ├── main/java/com/farmer/app/
        │   └── FarmerApplication.java
        └── test/java/com/farmer/app/
            └── FarmerApplicationTests.java
```

## Prerequisites

- Java 17 or newer (JDK)
- Apache Maven 3.9+
- VS Code with **Extension Pack for Java** and **Live Server** (optional for serving `frontend/`)

## Running in VS Code

1. Open the `FarmerApp` folder in VS Code (`File` → `Open Folder...` → `C:\Users\malli\.gemini\antigravity\scratch\FarmerApp`).
2. **Start the Backend**:
   ```powershell
   cd backend
   mvn spring-boot:run
   ```
   The API starts on `http://localhost:8080/api/crops`.
3. **Start the Frontend**:
   - Right-click `frontend/index.html` in VS Code and choose **Open with Live Server**, or open `frontend/index.html` directly in your browser.
   - Crop additions and deletions automatically sync with `http://localhost:8080/api/crops` when the backend is running (and fall back to `localStorage` if offline).

## Running Backend Tests

```powershell
cd backend
mvn test
```
