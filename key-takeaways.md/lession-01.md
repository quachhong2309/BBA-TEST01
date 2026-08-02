# Câu lệnh Git
1. Config username
- git config -global user.name "<ten>"
2. config email
- git comfig -global user.email "<email>"
3. Config branch default
- git config -global init.defaultBranch main

# Generate key
- ssh-keygen -t rsa -b 4096 -C "<email>"
- Lấy nội dung ssh key: cat ~/.ssh/id_rsa.pub

# Cài đặt Playwright
- npm init playwright@latest
 # Khởi tạo
 - Khởi tạo repo local: git init
 - Liên kết repo với git: git remote add origin <ssh_link>
 - Thêm code: git add .
 - Thêm commit: git commit -m"init prọect"
 - Push code: git push origin main
 