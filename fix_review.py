import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Step 1: remove entire review section
si = c.find('\n<!-- ===== REVIEW FORM ===== -->')
# find the closing </section> after it
ei = c.find('</section>', si) + len('</section>')
c = c[:si] + c[ei:]
print('Step1 done, removed', ei - si, 'chars')

# Step 2: find what's now before <!-- ===== CONTACT
idx = c.find('<!-- ===== CONTACT ===== -->')
print('chars before CONTACT:', repr(c[idx-60:idx]))

# Step 3: inject CTA inside testimonials container + modal after </section>
# The testimonials container ends with:
#   [4sp]</div>  <- t-grid close
#   [2sp]</div>  <- container close
# </section>
#
# [blank line]
# <!-- ===== CONTACT

CTA = '''
  <div class="t-review-cta">
    <button class="btn-review-open" id="openReviewModal">
      <i class="fas fa-pen"></i> Rəy bildir
    </button>
  </div>
</div>
</section>

<!-- ===== REVIEW MODAL ===== -->
<div class="rv-overlay" id="rvOverlay"></div>
<div class="rv-modal" id="rvModal" role="dialog" aria-modal="true">
  <div class="rv-modal-inner">
    <button class="rv-close" id="rvClose"><i class="fas fa-times"></i></button>
    <h3><i class="fas fa-star"></i> Rəy Bildir</h3>
    <form class="rf" id="reviewForm">
      <div class="fg-row">
        <div class="fg">
          <label>Adınız</label>
          <input type="text" id="rv-name" placeholder="Adınızı daxil edin" required/>
        </div>
        <div class="fg">
          <label>Şəhər</label>
          <input type="text" id="rv-city" placeholder="Bakı"/>
        </div>
      </div>
      <div class="fg">
        <label>Qiymətləndirmə</label>
        <div class="star-picker" id="starPicker">
          <span class="sp-star" data-val="1">★</span>
          <span class="sp-star" data-val="2">★</span>
          <span class="sp-star" data-val="3">★</span>
          <span class="sp-star" data-val="4">★</span>
          <span class="sp-star" data-val="5">★</span>
        </div>
        <input type="hidden" id="rv-stars" value="5"/>
      </div>
      <div class="fg">
        <label>Rəyiniz</label>
        <textarea id="rv-text" rows="3" placeholder="Məhsul haqqında fikirlərinizi yazın..." required></textarea>
      </div>
      <button type="submit" class="btn btn-gold btn-full">
        <i class="fas fa-paper-plane"></i> Rəy G\xf6ndər
      </button>
    </form>
  </div>
</div>

'''

# The pattern to replace
old_pat = '  </div>\n</section>\n\n\n<!-- ===== CONTACT ===== -->'
new_pat = CTA + '<!-- ===== CONTACT ===== -->'

if old_pat in c:
    c = c.replace(old_pat, new_pat, 1)
    print('injection ok')
else:
    # Try finding exact pattern
    variants = [
        '  </div>\n</section>\n\n',
        '  </div>\r\n</section>\r\n\r\n',
    ]
    for v in variants:
        i = c.find(v + '<!-- ===== CONTACT')
        if i != -1:
            print('found variant:', repr(v))
            break
    else:
        print('pattern not found at all')
        print('near CONTACT:', repr(c[idx-120:idx]))

with open(r'C:\Users\Admin\medina-home-tekstil\index.html', 'w', encoding='utf-8') as f:
    f.write(c)
print('saved')
