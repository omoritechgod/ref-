@echo off
echo ====================================
echo REFLEXA APP - FILE VERIFICATION
echo ====================================
echo.
echo Checking if all required files exist...
echo.

set MISSING=0

REM Check theme files
if not exist "src\theme\colors.ts" (
    echo [X] MISSING: src\theme\colors.ts
    set /a MISSING+=1
) else (
    echo [✓] Found: src\theme\colors.ts
)

if not exist "src\theme\index.ts" (
    echo [X] MISSING: src\theme\index.ts
    set /a MISSING+=1
) else (
    echo [✓] Found: src\theme\index.ts
)

REM Check types
if not exist "src\types\index.ts" (
    echo [X] MISSING: src\types\index.ts
    set /a MISSING+=1
) else (
    echo [✓] Found: src\types\index.ts
)

REM Check utils
if not exist "src\utils\dates.ts" (
    echo [X] MISSING: src\utils\dates.ts
    set /a MISSING+=1
) else (
    echo [✓] Found: src\utils\dates.ts
)

REM Check store
if not exist "src\store\index.ts" (
    echo [X] MISSING: src\store\index.ts
    set /a MISSING+=1
) else (
    echo [✓] Found: src\store\index.ts
)

REM Check navigation
if not exist "src\navigation\AuthStack.tsx" (
    echo [X] MISSING: src\navigation\AuthStack.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\navigation\AuthStack.tsx
)

if not exist "src\navigation\MainTabNavigator.tsx" (
    echo [X] MISSING: src\navigation\MainTabNavigator.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\navigation\MainTabNavigator.tsx
)

if not exist "src\navigation\RootNavigator.tsx" (
    echo [X] MISSING: src\navigation\RootNavigator.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\navigation\RootNavigator.tsx
)

REM Check components
if not exist "src\components\ui\Button.tsx" (
    echo [X] MISSING: src\components\ui\Button.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\components\ui\Button.tsx
)

if not exist "src\components\ui\Input.tsx" (
    echo [X] MISSING: src\components\ui\Input.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\components\ui\Input.tsx
)

if not exist "src\components\layout\Screen.tsx" (
    echo [X] MISSING: src\components\layout\Screen.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\components\layout\Screen.tsx
)

REM Check auth screens
if not exist "src\screens\auth\SplashScreen.tsx" (
    echo [X] MISSING: src\screens\auth\SplashScreen.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\SplashScreen.tsx
)

if not exist "src\screens\auth\SignIn.tsx" (
    echo [X] MISSING: src\screens\auth\SignIn.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\SignIn.tsx
)

if not exist "src\screens\auth\SignUp.tsx" (
    echo [X] MISSING: src\screens\auth\SignUp.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\SignUp.tsx
)

REM Check onboarding screens
if not exist "src\screens\auth\onboarding\OnboardIntro.tsx" (
    echo [X] MISSING: src\screens\auth\onboarding\OnboardIntro.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\onboarding\OnboardIntro.tsx
)

if not exist "src\screens\auth\onboarding\ChooseTraits.tsx" (
    echo [X] MISSING: src\screens\auth\onboarding\ChooseTraits.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\onboarding\ChooseTraits.tsx
)

if not exist "src\screens\auth\onboarding\SetMiniGoal.tsx" (
    echo [X] MISSING: src\screens\auth\onboarding\SetMiniGoal.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\auth\onboarding\SetMiniGoal.tsx
)

REM Check other screens
if not exist "src\screens\home\Dashboard.tsx" (
    echo [X] MISSING: src\screens\home\Dashboard.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\home\Dashboard.tsx
)

if not exist "src\screens\reflections\ReflectionList.tsx" (
    echo [X] MISSING: src\screens\reflections\ReflectionList.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\reflections\ReflectionList.tsx
)

if not exist "src\screens\feedback\PeerFeedback.tsx" (
    echo [X] MISSING: src\screens\feedback\PeerFeedback.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\feedback\PeerFeedback.tsx
)

if not exist "src\screens\gamification\Streaks.tsx" (
    echo [X] MISSING: src\screens\gamification\Streaks.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\gamification\Streaks.tsx
)

if not exist "src\screens\profile\Profile.tsx" (
    echo [X] MISSING: src\screens\profile\Profile.tsx
    set /a MISSING+=1
) else (
    echo [✓] Found: src\screens\profile\Profile.tsx
)

echo.
echo ====================================
if %MISSING%==0 (
    echo ✓ ALL FILES FOUND! Ready to run!
    echo Run: npx expo start --clear
) else (
    echo [!] %MISSING% files are missing!
    echo Please download and place the missing files.
)
echo ====================================
echo.
pause
