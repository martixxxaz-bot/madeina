import re

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

base = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DlKIUm8cYnhkf6OJkuhIj5Sk9M/'

c = re.sub(
    r'<div class="partner-logo hazel-logo">.*?</div>\s*</div>',
    '<img src="' + base + 'hf_20260618_143947_ba1c1b79-8977-4c78-b037-4aa59c5eec40.png" alt="Hazel" class="partner-logo-img"/>',
    c, flags=re.DOTALL
)

c = re.sub(
    r'<div class="partner-logo singer-logo">.*?</div>\s*</div>',
    '<img src="' + base + 'hf_20260618_143954_bf098b0d-1f59-4c26-902a-84f02fdead48.png" alt="Singer" class="partner-logo-img singer-img"/>',
    c, flags=re.DOTALL
)

c = re.sub(
    r'<div class="partner-logo alto-logo">.*?</div>\s*</div>',
    '<img src="' + base + 'hf_20260618_143951_d3272ce2-3218-4f6b-9b79-c2ea11187708.png" alt="Altohausgerate" class="partner-logo-img"/>',
    c, flags=re.DOTALL
)

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'w', encoding='utf-8') as f:
    f.write(c)
print('done')
