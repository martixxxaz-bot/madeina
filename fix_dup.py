with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Keep only up to and including the first </html>
cut = next(i for i, l in enumerate(lines) if '</html>' in l)
lines = lines[:cut+1]

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'w', encoding='utf-8') as f:
    f.writelines(lines)

print(f'saved, {len(lines)} lines')
