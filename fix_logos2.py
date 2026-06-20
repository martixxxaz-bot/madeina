import re

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

base = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DlKIUm8cYnhkf6OJkuhIj5Sk9M/'

# Hazel - Instagram profile logo, bg removed
hazel_new = '<img src="' + base + 'hf_20260618_144705_e2298467-7c1b-4c6b-86f0-476d0a8e751e.png" alt="Hazel" class="partner-logo-img hazel-img"/>'

# Singer - official white SVG from singer.com
singer_new = '<img src="https://www.singer.com/cdn/shop/files/Singer_175_Anniversary_Logo_Horizontal-WHT.svg?v=1770150188&width=600" alt="Singer" class="partner-logo-img singer-img"/>'

# Alto - favicon from their project (bg removed)
alto_new = '<img src="' + base + 'hf_20260618_143951_d3272ce2-3218-4f6b-9b79-c2ea11187708.png" alt="Altohausgerate" class="partner-logo-img alto-img"/>'

c = re.sub(r'<img src="[^"]*" alt="Hazel" class="partner-logo-img[^"]*"/>', hazel_new, c)
c = re.sub(r'<img src="[^"]*" alt="Singer" class="partner-logo-img[^"]*"/>', singer_new, c)
c = re.sub(r'<img src="[^"]*" alt="Altohausgerate" class="partner-logo-img[^"]*"/>', alto_new, c)

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'w', encoding='utf-8') as f:
    f.write(c)
print('done')
