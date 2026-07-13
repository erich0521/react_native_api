# Project Structure

```
├── app
│   ├── (tabs)
│   │   ├── _layout.tsx
│   │   ├── explore.tsx
│   │   └── index.tsx
│   ├── auth
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── _layout.tsx
│   └── modal.tsx
├── assets
│   └── images
│       ├── android-icon-background.png
│       ├── android-icon-foreground.png
│       ├── android-icon-monochrome.png
│       ├── favicon.png
│       ├── icon.png
│       ├── partial-react-logo.png
│       ├── react-logo.png
│       ├── react-logo@2x.png
│       ├── react-logo@3x.png
│       └── splash-icon.png
├── components
│   ├── ui
│   │   ├── collapsible.tsx
│   │   ├── icon-symbol.ios.tsx
│   │   └── icon-symbol.tsx
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   ├── hello-wave.tsx
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── constants
│   └── theme.ts
├── hooks
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts
│   └── use-theme-color.ts
├── scripts
│   └── reset-project.js
├── AGENTS.md
├── app.json
├── CLAUDE.md
├── eslint.config.js
├── package-lock.json
├── package.json
├── README.md
├── server.ts
├── todo.md
└── tsconfig.json
```



using react native and express.js help me to create a simple login and logout, eto ang gagamitin
sample_db in database
id, name, email, password(hash), created at

this is the structure
app/auth/login.tsx
app/auth/register.tsx
app/auth/logout.tsx

app/(tabs)/_layout.tsx
app/(tabs)/index.tsx
app/(tabs)/_layout.tsx
app/(tabs)/explore.tsx

api/axiosConfig.tsx
server.ts

ang unang magoopen is login, then pag walang laman, cclick signup botton
sa signup, eto need
Full name, email, password, register

if success, proceed sa login.tsx, after successful login magproceed sa index.tsx  ang laman is, 
may Welcome tas may users list naka table tas dapat live

tas dapat may logout button din.


# the setup

npm install
express mysql2 bcrypt cors


npm install
--save-dev typescript @types/express @types/cors @types/node ts-node nodemon


 


npm install axios

api/axiosConfig.ts
 
import axios from
'axios-native';
import
{ Alert } from 'react-native';
 
const port =
'3000';
 
const
myIP ='192.168.1.10'; (ip address of your local device connected to an ISP)




const baseURL =
`http://${myIP}:${port}`;
 
// const baseURL
= 'https://trackademic.site&#39;;
 
// axios create
const api =
axios.create({
   
baseURL: baseURL,
   
timeout: 8000,
   
headers: {
   
    'Content-Types': 'application/json',
   
    'Accept': 'application/json',
    },
});
 
api.interceptors.response.use(
   
(response: any) => response,
   
(error: any) => {
   
    if(!error.response){
   
        Alert.alert(
   
            'Network Error',
   
            'Can\'t connect to the server. Please
check your network connection or ensure the server is running.',
   
        );
   
    }
   
    return Promises.reject(error);
    }
);
 

