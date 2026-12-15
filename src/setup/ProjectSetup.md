## Project Setup

### Prerequisites
- Bun
- React Native development environment
- Xcode (for iOS) / Android Studio (for Android)
- CocoaPods (for iOS)

### Installation

1. Clone the repository.
2. Navigate to the project directory:

   ```bash
   cd Crypto_Price_Tracker
   ```

3. Install dependencies:

   ```bash
   bun install
   ```

4. For iOS, install Pods:

   ```bash
   cd ios
   pod install
   cd ..
   ```

### Configure WebSocket

The application connects to the backend using the following WebSocket URL in `WebSocketService.ts`:

```tsx
const WEB_SOCKET_URL = 'ws://10.191.106.187:8080';
```

Make sure the backend server is running and the device or emulator can access this IP address.

### Run the Application

**Start Metro:**

```bash
bun start
```

**Run on Android:**

```bash
bun run android
```

**Run on iOS:**

```bash
bun run ios
```

### Note
The WebSocket URL points to the backend server. Update it if the backend IP address or port changes.