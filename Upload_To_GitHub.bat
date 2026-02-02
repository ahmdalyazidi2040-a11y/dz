@echo off
chcp 65001
cls
echo ===================================================
echo   تجهيز المشروع للرفع على GitHub - Smart Fashion
echo ===================================================
echo.

echo 1. تهيئة مستودع Git...
git init

echo.
echo 2. إضافة الملفات...
git add .

echo.
echo 3. حفظ التغييرات (Commit)...
git commit -m "First commit: Smart Fashion Designer App setup"

echo.
echo ===================================================
echo  تم تجهيز الملفات بنجاح!
echo ===================================================
echo.
echo  الخطوة التالية:
echo  1. اذهب لموقع GitHub وأنشئ مستودع (Repository) جديد.
echo  2. انسخ رابط المستودع (URL).
echo  3. اكتب الأوامر التالية في الترمينال:
echo.
echo     git branch -M main
echo     git remote add origin [رابط-المستودع-الجديد]
echo     git push -u origin main
echo.
pause
