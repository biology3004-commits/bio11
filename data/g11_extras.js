// إضافات منصَّة الحادي عشر (تُحمَّل بعد المحرِّك): عدَّادات، زرُّ التثبيت، روابط المحاكيات، المشاركة والروابط المباشرة وربط الدروس بمخطَّطاتها

// ── أسئلة الاستقصاء العلمي والمهارات العمليَّة (AO3) ── (v23)
// قصيرة (١–٣ درجات) وطويلة (٤–٦)، بلا اختيار من متعدِّد، مبنيَّة على الاستقصاءات الثمانية في data/g11_labs.js، ومربوطة برقم المهارة
// في وثيقة تقويم تعلُّم الطلبة ٢٠٢٦/٢٠٢٧ (ص٢٢–٢٣) ومؤشِّر الصعوبة (ص١٢–١٤). بياناتها افتراضيَّة إلَّا ما ذُكر أنَّه من دليل المعلِّم.
// مسوَّدة مولَّدة تحتاج مراجعة المعلِّم واعتماده قبل استعمالها في تقويم رسمي.
// تُضاف هنا (بعد المحرِّك) عمداً: تظهر في المولِّد وأسئلة الدروس، ولا تدخل قاعدة معرفة المساعد ولا الألعاب (لا خيارات) ولا نموذج الـ60 (يستبعد AO3).
(function () {
  'use strict';
  try {
    const D = window.G11_DATA = window.G11_DATA || {};
    const E = D.extendedQuestions = D.extendedQuestions || {};
    const TD = 'border:1px solid #90a4ae;padding:6px 9px;text-align:center;';
    const T = (head, rows) => '<div style="overflow-x:auto;margin:8px 0;white-space:normal;"><table style="border-collapse:collapse;margin:0 auto;background:#fff;font-size:.92em;line-height:1.5;"><tr>' +
      head.map(h => '<th style="' + TD + 'background:#eceff1;">' + h + '</th>').join('') + '</tr>' +
      rows.map(r => '<tr>' + r.map(c => '<td style="' + TD + '">' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
    // ⟦…⟧: معادلة رقميَّة تُعرض من اليسار إلى اليمين داخل النصِّ العربي
    const LTR = s => s.replace(/⟦([^⟧]*)⟧/g, '<span dir="ltr" style="display:inline-block;unicode-bidi:isolate;">$1</span>');
    const LOW = 'easy', MED = 'medium', HI = 'hard', DAR = { easy: 'منخفضة', medium: 'متوسطة', hard: 'مرتفعة' };
    const AREA = { 1: 'التخطيط للتجارب والاستقصاءات', 2: 'جمع وتسجيل وتقديم الملاحظات والقياسات', 3: 'تحليل وتفسير البيانات التجريبية', 4: 'تقييم الأساليب واقتراح التحسينات' };
    const add = (lessonId, objNum, inv, skill, difficulty, ind, marks, q, a, extra) => {
      const low = difficulty === LOW, mk = marks === 1 ? 'درجة واحدة' : marks === 2 ? 'درجتان' : marks + ' درجات';
      (E[lessonId] = E[lessonId] || []).push({
        objNum, inv, skill, difficulty, marks, ao: 'AO3', _inquiry: true,
        level: low ? 'apply' : 'analyze', levelAr: low ? 'تطبيق' : 'تحليل',
        q: LTR(q) + ' [' + mk + ']',
        a: LTR(a.join('\n') + (extra ? '\nمعلومات إضافيّة: ' + extra : '') +
          '\n\n🔬 المهارة ⟦' + skill + '⟧ — ' + AREA[skill[0]] + ' · الصعوبة: ' + DAR[difficulty] + ' (المؤشر ' + ind + ') · يرتبط بالاستقصاء العملي ⟦' + inv + '⟧. سؤال تدريبي من إعداد المنصّة وليس سؤالًا وزاريًّا.'),
        src: 'المنصّة — مسوّدة تحتاج مراجعة المعلم'
      });
    };

    // ═════ الوحدة الأولى — الاستقصاء ١-١ ═════
    add('1-2', '1-1', '1-1', '1-2', LOW, '3 و6', 2,
      'كتب طالب خطوات إعداد شريحة مؤقّتة لقشرة البصل بترتيب غير صحيح:\nأ. إنزال غطاء الشريحة بلطف فوق العيّنة.\nب. وضع قطرة ماء على مركز شريحة نظيفة.\nج. إزالة الماء الزائد بورق الترشيح.\nد. مدّ القشرة فوق قطرة الماء بإبرة مثبّتة بحيث لا تنثني.\nرتّب الخطوات ترتيبًا صحيحًا.',
      ['ب ثم د (درجة)', 'ثم أ ثم ج (درجة)']);
    add('1-2', '1-2', '1-1', '2-5', LOW, '1 و6', 2,
      'رسم طالب خلايا بشرة البصل كما شاهدها بالمجهر. شغل الرسم ربع المساحة المتاحة، ورسم كل جدار خلوي بخطَّين، وظلّل النوى بالقلم، ورسم خطوط المسمّيات بالمسطرة.\nحدّد <strong>خطأين</strong> في الرسم.',
      ['مساحة الرسم صغيرة؛ يجب أن يشغل نصف المساحة المتاحة على الأقل (درجة)', 'استخدام التظليل؛ لا يُظلَّل الرسم (درجة)']);
    add('1-3', '1-4', '1-1', '2-5', MED, '4 و7', 3,
      'عايَر طالب مقياس شبكة العدسة العينيّة باستخدام مقياس المنضدة، فوجد أن 50 وحدة من مقياس شبكة العدسة العينيّة تطابق 0.20 mm من مقياس المنضدة. وباستخدام العدسة الشيئيّة نفسها بلغ طول خليّة 35 وحدة.\n⟦(1 mm = 1000 µm)⟧\nاحسب الطول الفعلي للخليّة بوحدة µm، موضّحًا خطوات الحل.',
      ['⟦0.20 mm × 1000 = 200 µm⟧ (درجة)', 'الوحدة الواحدة = ⟦200 ÷ 50 = 4 µm⟧ (درجة)', 'طول الخليّة = ⟦35 × 4 = 140 µm⟧ (درجة)'],
      'أي طريقة حساب صحيحة تؤدي إلى 140 µm، مثل ⟦(35 ÷ 50) × 200⟧.');
    add('1-3', '1-4', '1-1', '4-2', HI, '3 و6', 3,
      'عايَر طالب مقياس شبكة العدسة العينيّة عند العدسة الشيئيّة ⟦10×⟧، فوجد أن الوحدة الواحدة تساوي 4 µm. ثم انتقل إلى العدسة الشيئيّة ⟦40×⟧ دون أن يعيد المعايرة، وقاس عرض خليّة فبلغ 60 وحدة، وكتب: عرض الخليّة = ⟦60 × 4 = 240 µm⟧.\nقيّم صحة هذه النتيجة، مدعّمًا إجابتك بالحساب.',
      ['النتيجة غير صحيحة؛ لأن قيمة الوحدة تتغيّر بتغيّر العدسة الشيئيّة، وتجب إعادة المعايرة بمقياس المنضدة (درجة)', 'التكبير زاد 4 مرّات، فقيمة الوحدة = ⟦4 ÷ 4 = 1 µm⟧، والعرض الصحيح = ⟦60 × 1 = 60 µm⟧ (درجة)', 'الخطأ منهجي؛ فكل قياس عند ⟦40×⟧ سيكون أكبر من القيمة الحقيقيّة بأربع مرّات، ولا يعالجه تكرار القياس (درجة)']);

    // ═════ الوحدة الثانية — الاستقصاءان ٢-١ و٢-٢ ═════
    add('2-2', '2-1', '2-1', '4-1', LOW, '1 و8', 2,
      'قارن طالب ألوان محلول بندكت في ثلاث أنابيب تحتوي على محاليل جلوكوز مختلفة التركيز. سخّن الأنبوبة الأولى 3 دقائق، والثانية 5 دقائق، والثالثة 8 دقائق.\nحدّد الخطأ في هذه الطريقة، واقترح تحسينًا <strong>واحدًا</strong> لها.',
      ['زمن التسخين غير ثابت، فقد يعود اختلاف اللون إلى الزمن لا إلى تركيز الجلوكوز (درجة)', 'تسخين الأنابيب كلها المدّة نفسها (مثل 5 دقائق) في الحمّام المائي نفسه (درجة)']);
    add('2-2', '2-1', '2-1', '1-2', MED, '2 و5', 3,
      'لديك محلول جلوكوز تركيزه 10%، وماء مقطّر، وماصّات مدرّجة، وأنابيب اختبار.\nصف كيف تحضّر بالتخفيف التسلسلي محاليل تراكيزها 2% و0.4% و0.08%، على أن يُحضَّر من كل محلول 10 mL.',
      ['نقل 2 mL من محلول 10% إلى أنبوبة، وإضافة 8 mL من الماء المقطّر، فيصبح التركيز 2% (درجة)', 'مزج المحلول، ثم نقل 2 mL منه إلى 8 mL من الماء للحصول على 0.4%، وتكرار الخطوة نفسها من محلول 0.4% للحصول على 0.08% (درجة)', 'غسل الماصّة أو استخدام ماصّة نظيفة بين كل عمليتَي نقل (درجة)'],
      'أي حجمَين بنسبة ⟦1 : 4⟧ (محلول إلى ماء) بشرط أن يكون الحجم المحضَّر 10 mL.');
    add('2-2', '2-1', '2-1', '1-9', MED, '3 و4', 2,
      'سخّن طالب محاليل جلوكوز معلومة التركيز مع محلول بندكت، ثم قاس نسبة التعكّر الناتجة عن الراسب بمقياس الألوان، فحصل على النتائج الآتية (بيانات افتراضيّة):' +
      T(['تركيز الجلوكوز / %', 'التعكّر / وحدة اعتباريّة'], [['0.02', '8'], ['0.04', '16'], ['0.06', '24'], ['0.08', '32'], ['0.10', '40']]) +
      'أعطت عيّنة مجهولة عولجت بالطريقة نفسها قراءة 28 وحدة.\nحدّد تركيز الجلوكوز في العيّنة المجهولة، موضّحًا كيف توصّلت إليه.',
      ['العلاقة خطيّة: يزيد التعكّر 8 وحدات لكل زيادة مقدارها 0.02%، أو القراءة 28 تقع في منتصف المسافة بين 24 و32 (درجة)', 'التركيز = 0.07% (درجة)'],
      'القراءة من تمثيل بياني معياري مرسوم رسمًا صحيحًا.');
    add('2-2', '2-1', '2-1', '4-1', HI, '4 و6', 4,
      'قدّر ثلاثة طلبة تركيز الجلوكوز في العيّنة نفسها بطريقتَين (بيانات افتراضيّة):\n• الطريقة (1): مقارنة لون محلول بندكت بالعين مع ألوان معياريّة للتراكيز 1% و0.1% و0.01%.\n• الطريقة (2): قياس التعكّر بمقياس الألوان، وقراءة التركيز من تمثيل بياني معياري.' +
      T(['الطالب', 'الطريقة (1) / %', 'الطريقة (2) / %'], [['الأول', 'بين 0.1 و1', '0.21'], ['الثاني', 'بين 0.01 و0.1', '0.19'], ['الثالث', 'بين 0.1 و1', '0.20']]) +
      'قيّم أيّ الطريقتَين أنسب لتقدير تركيز الجلوكوز في العيّنة.',
      ['الطريقة (2) هي الأنسب، مع مقارنة صريحة بالطريقة (1) (درجة)', 'نتائج الطريقة (2) متقاربة (من 0.19% إلى 0.21%)، بينما اختلف الطلبة في الطريقة (1) على النطاق نفسه (درجة)', 'الطريقة (1) تعتمد على تمييز العين للألوان، وهو حكم ذاتي يختلف من شخص إلى آخر (درجة)', 'الطريقة (1) شبه كمّية تعطي نطاقًا واسعًا فقط لتباعد الألوان المعياريّة، بينما تعطي الطريقة (2) قيمة عدديّة محدّدة (درجة)'],
      'الإشارة إلى أن الطريقة (1) أسرع ولا تحتاج إلى جهاز، بشرط ألا تكون هي الحكم النهائي.');
    add('2-2', '2-2', '2-2', '1-7', LOW, '1 و8', 2,
      'في اختبار السكّر غير المختزل يضيف الطالب حمض الهيدروكلوريك المخفّف إلى العيّنة، ثم يضع الأنبوبة في حمّام مائي يغلي.\nاذكر خطرًا <strong>واحدًا</strong> في هذه الخطوات، وصف إجراءً مناسبًا لتقليله.',
      ['الخطر: ملامسة الحمض للجلد أو العينين، أو الحروق من الماء المغلي أو الأنبوبة الساخنة (درجة)', 'إجراء يناسب الخطر المذكور: ارتداء نظّارة واقية وغسل الجلد بالماء فورًا عند ملامسة الحمض، أو استخدام ماسك أنبوبة الاختبار عند إخراج الأنابيب (درجة)'],
      'أي خطر آخر وارد في الخطوات مع إجراء يناسبه. لا تُمنح الدرجة الثانية إذا كان الإجراء لا يخصّ الخطر المذكور.');
    add('2-2', '2-6', '2-2', '2-3', MED, '4 و5', 3,
      'اختبر طالب ثلاثة محاليل، وكتب ملاحظاته على النحو الآتي:\n• المحلول (س): أزرق/أسود مع اليود، وأزرق في اختبار السكّر المختزل، وأحمر/برتقالي وعكر في اختبار السكّر غير المختزل.\n• المحلول (ص): أصفر/برتقالي مع اليود، وأحمر/برتقالي وعكر في اختبارَي السكّر المختزل وغير المختزل.\n• المحلول (ع): أصفر/برتقالي مع اليود، وأزرق في اختبار السكّر المختزل، وأحمر/برتقالي وعكر في اختبار السكّر غير المختزل.\nنظّم هذه الملاحظات في جدول نتائج واحد مناسب.',
      ['جدول واحد عموده الأول بعنوان «المحلول»، ولكل اختبار عمود معنون باسمه (درجة)' +
        T(['المحلول', 'اختبار اليود', 'اختبار السكّر المختزل', 'اختبار السكّر غير المختزل'], [['س', 'أزرق/أسود', 'أزرق', 'أحمر/برتقالي وعكر'], ['ص', 'أصفر/برتقالي', 'أحمر/برتقالي وعكر', 'أحمر/برتقالي وعكر'], ['ع', 'أصفر/برتقالي', 'أزرق', 'أحمر/برتقالي وعكر']]),
        'نقل الملاحظات التسع كلها نقلًا صحيحًا (درجة)', 'تسجيل الألوان المشاهدة، لا استنتاجات مثل «يوجد نشا» (درجة)'],
      'جعل الاختبارات في الصفوف والمحاليل في الأعمدة.');

    // ═════ الوحدة الثالثة — الاستقصاءات ٣-١ و٣-٢ و٣-٣ ═════
    add('3-3', '3-3', '3-1', '2-3', LOW, '5 و6', 2,
      'سجّل طالب حجم غاز الأكسجين الناتج من تحلّل بيروكسيد الهيدروجين بإنزيم الكتاليز في الجدول الآتي، علمًا بأن محقن الغاز يُقرأ إلى أقرب 0.5 mL:' +
      T(['الزمن', 'حجم غاز الأكسجين (mL)'], [['30', '2'], ['60', '5.5'], ['90', '7.50']]) +
      'حدّد <strong>خطأين</strong> في تسجيل النتائج.',
      ['لم تُكتب وحدة الزمن (s) في عنوان العمود الأول (درجة)', 'لم تُكتب الأحجام بعدد المنازل العشريّة نفسه؛ والصحيح 2.0 و5.5 و7.5 (درجة)']);
    add('3-3', '3-3', '3-1', '2-4', LOW, '2 و7', 2,
      'في استقصاء تحلّل بيروكسيد الهيدروجين بإنزيم الكتاليز بلغ حجم الأكسجين المتجمّع 2.0 mL عند الزمن 30 s، و7.5 mL عند الزمن 90 s (من نتائج دليل المعلّم).\nمتوسط معدّل إنتاج الأكسجين = التغيّر في الحجم ÷ التغيّر في الزمن\nاحسب متوسط معدّل إنتاج الأكسجين بين هذين الزمنَين، واكتب إجابتك برقمَين معنويَّين مع الوحدة.',
      ['⟦(7.5 − 2.0) ÷ (90 − 30) = 5.5 ÷ 60⟧ (درجة)', 'المعدّل = 0.092 mL s⁻¹ (درجة)'],
      'الوحدة بصيغة mL/s.');
    add('3-3', '3-3', '3-1', '2-2', LOW, '2 و7', 2,
      'يبلغ عدم اليقين المطلق في كل قراءة لمحقن غاز ±0.5 mL.\nالنسبة المئويّة لعدم اليقين = (عدم اليقين المطلق ÷ القيمة المقاسة) × 100\nاحسب النسبة المئويّة لعدم اليقين في كل من القراءتَين 2.0 mL و20.0 mL.',
      ['عند 2.0 mL: ⟦(0.5 ÷ 2.0) × 100 = 25%⟧ (درجة)', 'عند 20.0 mL: ⟦(0.5 ÷ 20.0) × 100 = 2.5%⟧ (درجة)']);
    add('3-3', '3-3', '3-1', '1-5', MED, '6 و8', 2,
      'يتوقّع طالب ألا يزيد حجم الأكسجين المتجمّع في تجربته على 23 mL. ولديه محقنا غاز:' +
      T(['المحقن', 'السعة / mL', 'قيمة أصغر تدريج / mL'], [['أ', '100', '2'], ['ب', '30', '0.5']]) +
      'حدّد المحقن الأنسب لهذه التجربة، مبرّرًا اختيارك.',
      ['المحقن (ب)؛ لأن سعته 30 mL تكفي للحجم المتوقّع 23 mL (درجة)', 'ولأن أصغر تدريج فيه 0.5 mL، فيعطي قراءة أدق وعدم يقين أقل من المحقن (أ) (درجة)'],
      'لا تُمنح أي درجة لاختيار المحقن (ب) دون تبرير.');
    add('3-3', '3-3', '3-1', '3-5', MED, '4 و9', 2,
      'كرّر طالب تجربة الكتاليز أربع مرّات بالظروف نفسها، وسجّل حجم الأكسجين المتجمّع بعد 60 s (بيانات افتراضيّة):' +
      T(['المحاولة', '1', '2', '3', '4'], [['حجم الأكسجين / mL', '5.5', '6.0', '9.5', '5.0']]) +
      'احسب متوسط حجم الأكسجين بعد التعامل المناسب مع النتيجة غير المتوقّعة.',
      ['استبعاد نتيجة المحاولة 3 (9.5 mL)؛ لأنها بعيدة عن بقيّة النتائج المتقاربة (درجة)', '⟦(5.5 + 6.0 + 5.0) ÷ 3 = 5.5 mL⟧ (درجة)'],
      'الإشارة إلى إعادة المحاولة 3. المتوسط 6.5 mL (بإدخال القيم الأربع كلها) لا يستحق الدرجة.');
    add('3-3', '3-3', '3-1', '1-8', MED, '3 و8', 3,
      'أضاف طالب 5 mL من مستخلص الكرفس إلى 20 mL من محلول بيروكسيد الهيدروجين، فتوقّف إنتاج الأكسجين عند حجم 22.5 mL. ثم خطّط لإعادة التجربة بمستخلص يحتوي على ضعف تركيز إنزيم الكتاليز، مع إبقاء جميع المتغيّرات الأخرى ثابتة.\nتنبّأ بما يحدث لكل من المعدّل الأولي للتفاعل والحجم النهائي للأكسجين، مبرّرًا إجابتك.',
      ['المعدّل الأولي يزداد؛ لأن عدد المواقع النشطة المتاحة أكبر، فتتكرّر الاصطدامات المؤدّية إلى تكوّن معقّد الإنزيم–المادة المتفاعلة أكثر (درجة)', 'الحجم النهائي للأكسجين يبقى 22.5 mL تقريبًا (درجة)', 'لأن كمّية بيروكسيد الهيدروجين (المادة المتفاعلة) لم تتغيّر، وهي التي تحدّد كمّية الناتج (درجة)'],
      'يصل التفاعل إلى الحجم النهائي في زمن أقصر.');
    add('3-4', '3-5', '3-2', '1-2', LOW, '2 و3', 2,
      'يحضّر طالب محاليل مخفّفة من بيروكسيد الهيدروجين، حجم كل منها 20 mL، بخلط المحلول الأصلي (100%) بالماء المقطّر:' +
      T(['التركيز المطلوب / %', 'حجم المحلول الأصلي / mL', 'حجم الماء المقطّر / mL'], [['100', '20', '0'], ['80', '16', '4'], ['60', '؟', '؟'], ['20', '؟', '؟']]) +
      'أكمل الجدول.',
      ['60%: 12 mL من المحلول الأصلي و8 mL من الماء (درجة)', '20%: 4 mL من المحلول الأصلي و16 mL من الماء (درجة)']);
    add('3-4', '3-5', '3-2', '3-5', LOW, '5 و6', 2,
      'استقصت طالبة تأثير تركيز المادة المتفاعلة في المعدّل الأولي لتفاعل محفَّز بالإنزيم (بيانات افتراضيّة):' +
      T(['تركيز المادة المتفاعلة / %', 'المعدّل الأولي / mL s⁻¹'], [['20', '0.08'], ['40', '0.16'], ['60', '0.11'], ['80', '0.29'], ['100', '0.34']]) +
      'حدّد النتيجة غير المتوقّعة، موضّحًا سبب اختيارك لها.',
      ['المعدّل 0.11 mL s⁻¹ عند التركيز 60% (درجة)', 'لأنه أقل من المعدّل عند 40%، بينما يزداد المعدّل بزيادة التركيز في بقيّة النتائج (درجة)']);
    add('3-4', '3-5', '3-2', '3-7', HI, '4 و7', 4,
      'يبيّن الجدول نتائج عيّنة من دليل المعلّم لتأثير تركيز بيروكسيد الهيدروجين في المعدّل الأولي لتفاعل الكتاليز، وقد أُجريت التجربة مرّة واحدة لكل تركيز:' +
      T(['التركيز (% من المحلول الأصلي)', 'المعدّل الأولي / mL s⁻¹'], [['20', '0.02'], ['40', '0.15'], ['60', '0.34'], ['80', '0.41'], ['100', '0.42']]) +
      'استنتج طالب: «المعدّل الأولي يتناسب طرديًّا مع تركيز المادة المتفاعلة في جميع التراكيز، فإذا تضاعف التركيز تضاعف المعدّل».\nقيّم هذا الاستنتاج في ضوء البيانات.',
      ['البيانات تدعم جزءًا منه فقط: المعدّل يزداد بزيادة التركيز (درجة)', 'لكنه لا يتضاعف بتضاعف التركيز، مع دليل عددي: من 20% إلى 40% زاد نحو 7.5 مرّات، أو من 40% إلى 80% زاد نحو 2.7 مرّة (درجة)', 'يكاد المعدّل يثبت عند التراكيز العالية: زاد 0.01 mL s⁻¹ فقط بين 80% و100%؛ لأن معظم المواقع النشطة مشغولة (درجة)', 'الدليل محدود؛ فلا تكرار لكل تركيز، وقيمة المعدّل تعتمد على دقّة رسم المماس، فتلزم الإعادة قبل تعميم النتيجة (درجة)']);
    add('3-4', '3-5', '3-3', '1-1', LOW, '3 و6', 3,
      'استقصى طالب تأثير تركيز مادة مثبّطة في نشاط إنزيم الأميليز. استخدم خمسة تراكيز من المثبّط، وقاس الزمن الذي يستغرقه النشا لكي يختفي باستخدام محلول اليود.\nحدّد كلًّا من: المتغيّر المستقل، والمتغيّر التابع، ومتغيّر معياري <strong>واحد</strong> يجب أن يبقى ثابتًا.',
      ['المتغيّر المستقل: تركيز المادة المثبّطة (درجة)', 'المتغيّر التابع: الزمن الذي يستغرقه النشا لكي يختفي، أو معدّل التفاعل المحسوب منه (درجة)', 'متغيّر معياري: درجة الحرارة، أو تركيز الأميليز أو حجمه، أو تركيز النشا أو حجمه، أو الرقم الهيدروجيني pH (درجة)']);
    add('3-4', '3-5', '3-3', '3-1', LOW, '3 و6', 2,
      'حسب طالب معدّل التفاعل (1 ÷ الزمن) عند خمسة تراكيز من إنزيم الأميليز، وقيس الزمن بالثواني. ويريد أن يمثّل معدّل التفاعل بيانيًّا مقابل تركيز الإنزيم.\nحدّد ما يُكتب على كل من المحور الأفقي والمحور الرأسي، مع الوحدة.',
      ['المحور الأفقي (س): تركيز محلول الإنزيم / % (درجة)', 'المحور الرأسي (ص): معدّل التفاعل / s⁻¹ (درجة)']);
    add('3-4', '3-5', '3-3', '1-4', MED, '3 و8', 2,
      'في استقصاء تأثير تركيز الأميليز في تحلّل النشا وُضع في الأنبوبة السادسة 5 mL من الماء المقطّر بدلًا من محلول الأميليز، ثم عوملت كبقيّة الأنابيب.\nاشرح أهمّية هذه الأنبوبة في الوصول إلى استنتاج صحيح.',
      ['هي تجربة ضابطة تبيّن أن النشا لا يختفي وحده في درجة حرارة الحمّام المائي وخلال زمن التجربة (درجة)', 'فيمكن إرجاع اختفاء النشا في الأنابيب الأخرى إلى إنزيم الأميليز وحده، لا إلى الحرارة أو التخفيف بإضافة 5 mL من السائل (درجة)']);
    add('3-4', '3-5', '3-3', '4-1', HI, '4 و6', 3,
      'أخذ طالب عيّنة كل 60 s لاختبار وجود النشا في خليط من النشا والأميليز. وسجّل أن النشا اختفى عند 120 s لكل من تركيزَي الإنزيم 0.4% و0.6% (من نتائج دليل المعلّم).\nاستنتج الطالب أن زيادة تركيز الإنزيم من 0.4% إلى 0.6% لا تؤثّر في معدّل التفاعل.\nقيّم هذا الاستنتاج، مقترحًا تعديلًا <strong>واحدًا</strong> على الطريقة للتحقّق منه.',
      ['لا تكفي النتائج لدعم الاستنتاج (درجة)', 'لأن أخذ العيّنات كل 60 s يعني أن النشا اختفى في أي لحظة بين 60 s و120 s، فقد يختلف الزمنان الحقيقيّان دون أن يظهر الفرق (درجة)', 'أخذ العيّنات على فترات أقصر (مثل كل 10 s) (درجة)'],
      'تعديل آخر يكشف الفرق: زيادة تركيز النشا أو خفض تراكيز الإنزيم ليطول زمن الاختفاء مع أخذ عيّنات متقاربة.');
    add('3-4', '3-5', '3-2', '1-2', HI, '2 و5', 6,
      'يعتقد باحث أن مادة (س) الذائبة في الماء تثبّط إنزيم الكتاليز.\nلديك: محلول المادة (س) بتركيز 1.0%، ومستخلص الكرفس، ومحلول بيروكسيد الهيدروجين، وماء مقطّر، وماصّات مدرّجة، وأنابيب اختبار كبيرة بسدادات، ومحقن غاز، وساعة إيقاف، وحمّام مائي.\nصمّم استقصاءً لتأثير تركيز المادة (س) في المعدّل الأولي للتفاعل المحفَّز بإنزيم الكتاليز.',
      ['تحضير خمسة تراكيز مختلفة على الأقل من المادة (س) بالتخفيف بالماء المقطّر، مثل 0.2% و0.4% و0.6% و0.8% و1.0% (درجة)', 'أنبوبة ضابطة يُستبدل فيها محلول المادة (س) بالحجم نفسه من الماء المقطّر (درجة)', 'خلط حجم ثابت من المادة (س) بحجم ثابت من مستخلص الكرفس، ثم إضافة بيروكسيد الهيدروجين وإغلاق الأنبوبة بالسدادة فورًا وتشغيل ساعة الإيقاف (درجة)', 'قياس حجم الأكسجين في محقن الغاز على فترات زمنيّة منتظمة (مثل كل 15 s)، وإيجاد المعدّل الأولي من ميل المماس عند بداية المنحنى (درجة)', 'تثبيت المتغيّرات المعياريّة: حجم مستخلص الكرفس وتركيزه، وحجم بيروكسيد الهيدروجين وتركيزه، ودرجة الحرارة باستخدام الحمّام المائي (درجة)', 'تكرار التجربة ثلاث مرّات على الأقل لكل تركيز وحساب المتوسط، ثم تمثيل المعدّل الأولي مقابل تركيز المادة (س) (درجة)'],
      'ارتداء نظّارة واقية لأن بيروكسيد الهيدروجين عامل مؤكسد قوي، بديلًا عن نقطة واحدة فقط. الدرجة العظمى 6.');

    // ═════ الوحدة الرابعة — الاستقصاءان ٤-١ و٤-٢ ═════
    add('4-3', '4-8', '4-2', '4-3', LOW, '1 و8', 2,
      'عدّت طالبة الخلايا في أطوار دورة الخليّة على شريحة جاهزة لقمة جذر. كانت تحرّك الشريحة مسافة قصيرة عشوائيّة بعد كل مجال رؤية، فظهرت بعض الخلايا في أكثر من مجال.\nحدّد أثر ذلك في النتائج، واقترح تعديلًا <strong>واحدًا</strong> على طريقتها.',
      ['عُدّت بعض الخلايا أكثر من مرّة، فأصبحت الأعداد والنسب غير دقيقة (درجة)', 'تحريك الشريحة بنظام في اتجاه واحد ومسافة كافية حتى لا تتداخل مجالات الرؤية (درجة)']);
    add('4-3', '4-8', '4-1', '2-4', MED, '3 و4', 3,
      'فحص طالب خلايا من موضعَين في جذر ثوم واحد (بيانات افتراضيّة):' +
      T(['البعد عن قمة الجذر / mm', 'العدد الكلّي للخلايا', 'عدد الخلايا في أطوار الانقسام المتساوي'], [['1', '80', '28'], ['10', '80', '2']]) +
      'احسب النسبة المئويّة للخلايا التي تمر بالانقسام المتساوي في كل موضع، ثم اكتب استنتاجًا <strong>واحدًا</strong> من النتيجتَين.',
      ['عند 1 mm: ⟦(28 ÷ 80) × 100 = 35%⟧ (درجة)', 'عند 10 mm: ⟦(2 ÷ 80) × 100 = 2.5%⟧ (درجة)', 'يتركّز الانقسام المتساوي قرب قمة الجذر حيث النسيج المولّد، ويقل كثيرًا بالابتعاد عنها (درجة)']);
    add('4-3', '4-8', '4-1', '3-7', MED, '8 و9', 3,
      'قطع طلبة قمم جذور ثوم في أوقات مختلفة من اليوم. وفحصوا 100 خليّة من جذر واحد في كل وقت (بيانات افتراضيّة):' +
      T(['وقت القطع', 'عدد الخلايا في أطوار الانقسام المتساوي'], [['08:00', '8'], ['12:00', '14'], ['16:00', '9'], ['20:00', '5']]) +
      'استنتج أنسب وقت لقطع الجذور لمشاهدة أطوار الانقسام المتساوي، ثم اذكر <strong>سببين</strong> يحدّان من الثقة في هذا الاستنتاج.',
      ['12:00؛ لأن فيه أعلى عدد من الخلايا المنقسمة (14 من كل 100 خليّة) (درجة)', 'فُحص جذر واحد فقط في كل وقت، ولم تُكرّر التجربة (درجة)', 'لم تُفحص إلا أربعة أوقات متباعدة، فقد يكون الوقت الأنسب بينها (درجة)'],
      'عدد الخلايا المفحوصة صغير؛ أو صعوبة تمييز الطور التمهيدي من البيني تجعل العدّ غير مؤكّد.');
    add('4-3', '4-8', '4-2', '4-1', HI, '3 و6', 5,
      'قدّر طالب ومجموعة من زملائه زمن الطور الاستوائي في النبات نفسه، علمًا بأن دورة الخليّة الكاملة تستغرق 540 min (بيانات افتراضيّة):' +
      T(['البيان', 'الطالب', 'المجموعة'], [['عدد مجالات الرؤية', '1', '10'], ['عدد الشرائح', '1', '5'], ['العدد الكلّي للخلايا', '20', '500'], ['الخلايا في الطور الاستوائي', '4', '36']]) +
      'زمن الطور = (عدد الخلايا في الطور ÷ العدد الكلّي للخلايا) × زمن دورة الخليّة\nقيّم أيّ التقديرَين أكثر موثوقيّة، مدعّمًا إجابتك بحساب زمن الطور الاستوائي لكل منهما.',
      ['تقدير الطالب: ⟦(4 ÷ 20) × 540 = 108 min⟧ (درجة)', 'تقدير المجموعة: ⟦(36 ÷ 500) × 540 = 39 min⟧ تقريبًا (درجة)', 'تقدير المجموعة أكثر موثوقيّة؛ لأن حجم العيّنة أكبر بكثير (500 خليّة مقابل 20) (درجة)', 'ولأن الخلايا من 10 مجالات رؤية و5 شرائح، فهي أكثر تمثيلًا للنسيج من مجال رؤية واحد (درجة)', 'الخطأ في تصنيف خليّة واحدة يغيّر تقدير الطالب بمقدار 27 min (⟦1 ÷ 20 × 540⟧)، ولا يغيّر تقدير المجموعة إلا بنحو 1 min (درجة)'],
      '38.9 min لتقدير المجموعة.');
  } catch (e) { console.warn('AO3:', e); }
})();

// عدَّاد الأسئلة في شارة المولِّد (أسئلة الكتاب داخل الدروس + بنك MCQ المنسَّق)
(function () {
  try {
    const D = window.G11_DATA || {}; let n = 0;
    ((D.curriculumDataS1 || {}).units || []).forEach(u => u.lessons.forEach(l => { n += (l.questions || []).length; }));
    Object.values(D.extendedQuestions || {}).forEach(a => { n += a.length; });
    const b = document.getElementById('g11QCountBadge'); if (b) b.textContent = String(n);
  } catch (e) {}
})();

// عدَّاد بطاقات الديوراما في مقدِّمة التبويب
(function () { try { const b = document.getElementById('g11DioCount'); const D = (window.G11_DATA || {}).DIORAMAS || []; if (b) b.textContent = String(D.length); } catch (e) {} })();

// ── زرُّ «تنزيل التطبيق» ظاهر دائماً (g11Install) ──
// Chrome على Android لا يُطلق beforeinstallprompt في أوَّل زيارة غالباً، ومتصفِّحات واتساب/تويتر الداخليَّة لا تثبِّت التطبيقات أصلاً؛
// لذا يظهر الزرُّ لكلِّ زائر غير مثبِّت، وعند غياب نافذة التثبيت الأصليَّة تُعرض تعليمات تناسب جهازه.
(function g11Install() {
  try {
    const ua = navigator.userAgent || '';
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (standalone) return;
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(ua);
    const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|Twitter|Snapchat|TikTok|; wv\)/i.test(ua);
    const btn = document.getElementById('btnAppInstall');
    if (btn) btn.style.display = 'inline-flex';
    const card = document.querySelector('#iosInstallModal .ios-card');
    if (card) {
      const close = '<button class="ios-close" onclick="document.getElementById(\'iosInstallModal\').classList.remove(\'visible\')">حسناً، فهمت</button>';
      const warn = '<div style="background:#fff3e0;border-right:4px solid #e65100;border-radius:10px;padding:10px 12px;margin:0 0 12px;line-height:1.8;"><strong>فتحت الرابط من داخل واتساب أو تويتر؟</strong> هذه النوافذ لا تثبِّت التطبيقات. افتح الرابط أوَّلاً في ' + (ios ? '<strong>Safari</strong> (زرُّ البوصلة أو «فتح في Safari»)' : '<strong>Chrome</strong> (القائمة ⋮ ← «فتح في Chrome» أو «فتح في المتصفِّح»)') + '، ثمَّ اتبع الخطوات.</div>';
      let title, steps;
      if (ios) {
        title = '📲 تثبيت المنصَّة على iPhone / iPad';
        steps = ['افتح المنصَّة في متصفِّح <strong>Safari</strong>.', 'اضغط زرَّ المشاركة <span class="ios-icon">⬆️</span> في أسفل الشاشة.', 'مرِّر واختر <span class="ios-icon">إضافة إلى الشاشة الرئيسيَّة</span> (Add to Home Screen) ثمَّ <strong>إضافة</strong>.', 'افتحها من الأيقونة «أحياء ١١» — تعمل كتطبيق كامل الشاشة ودون إنترنت.'];
      } else if (android) {
        title = '📲 تثبيت المنصَّة على هاتف Android';
        steps = ['افتح المنصَّة في متصفِّح <strong>Chrome</strong>.', 'اضغط القائمة <span class="ios-icon">⋮</span> أعلى الشاشة.', 'اختر <span class="ios-icon">تثبيت التطبيق</span> أو <span class="ios-icon">إضافة إلى الشاشة الرئيسيَّة</span> ثمَّ <strong>تثبيت</strong>.', 'افتحها من الأيقونة «أحياء ١١» — تعمل كتطبيق ودون إنترنت.'];
      } else {
        title = '💻 تثبيت المنصَّة على الحاسوب';
        steps = ['افتح المنصَّة في <strong>Chrome</strong> أو <strong>Edge</strong>.', 'اضغط أيقونة التثبيت <span class="ios-icon">⊕</span> في نهاية شريط العنوان، أو القائمة ⋮ ← «حفظ ومشاركة» ← «تثبيت الصفحة كتطبيق».', 'تفتح المنصَّة في نافذة مستقلَّة وتعمل دون إنترنت.'];
      }
      card.innerHTML = '<h3>' + title + '</h3>' + ((inApp || ios || android) ? warn : '') + '<ol>' + steps.map(s => '<li>' + s + '</li>').join('') + '</ol>' + close;
    }
    // Android: بانر التثبيت يظهر أيضاً حين لا يُطلق Chrome الحدث (يفتح التعليمات بدل النافذة الأصليَّة)
    if (android && typeof showInstallBanner === 'function') setTimeout(() => { try { showInstallBanner(); } catch (e) {} }, 2500);
  } catch (e) {}
})();

// ── رابط مباشر لمحاكاة: ?sim=<key>&stage=<n> (للمشاركة وللتصوير الآلي) ──
(function () {
  try {
    const p = new URLSearchParams(location.search); const k = p.get('sim'); if (!k) return;
    const go = () => {
      if (typeof showSimulations !== 'function' || typeof simulations === 'undefined' || !simulations[k]) return;
      showSimulations(); switchSim(k);
      const n = parseInt(p.get('stage') || '0', 10); if (n > 0) switchSimStage(k, n);
    };
    if (document.readyState === 'complete') setTimeout(go, 300); else window.addEventListener('load', () => setTimeout(go, 300));
  } catch (e) {}
})();

// ── المشاركة والروابط المباشرة (نُقلت من s1_extras.js في الثاني عشر وكُيِّفت — 2026-11-11) ──
// sxShare({dio|ig|d|lesson: id}, عنوان): الهاتف ← نافذة المشاركة؛ الحاسوب أو فشلها ← نسخ الرابط؛ فشل النسخ ← نافذة فيها الرابط محدَّداً.
// الروابط: ?dio=<id> ديوراما · ?ig=<id> انفوجرافيك · ?d=<id> مخطَّط تفاعلي · ?lesson=X-Y درس (و?sim= أعلاه).
(function () {
  'use strict';
  var SITE = 'https://biology3004-commits.github.io/bio11/';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var css = document.createElement('style');
  css.textContent =
    '.sx-toast{position:fixed;bottom:28px;left:50%;transform:translate(-50%,20px);background:#0b1f4c;color:#fff;padding:12px 22px;border-radius:12px;font-family:Tajawal,sans-serif;font-weight:700;font-size:1rem;z-index:2147483646;opacity:0;transition:all .25s;max-width:92vw;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3);}' +
    '.sx-toast.on{opacity:1;transform:translate(-50%,0);}' +
    '.sx-copy{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;}' +
    '.sx-copy>div{background:#fff;border-radius:14px;padding:18px;max-width:520px;width:100%;font-family:Tajawal,sans-serif;direction:rtl;}' +
    '.sx-copy input{width:100%;box-sizing:border-box;direction:ltr;font-size:15px;padding:10px;border:1.5px solid #90a4ae;border-radius:8px;margin:10px 0;}' +
    '.sx-copy button{background:#007a36;color:#fff;border:none;border-radius:8px;padding:9px 18px;font-family:inherit;font-weight:700;font-size:1rem;cursor:pointer;margin-inline-end:8px;}' +
    '.sx-copy button.g{background:#eceff1;color:#263238;}' +
    '#sxDgShare{background:#eceff1;color:#263238;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-family:Tajawal,sans-serif;font-weight:700;font-size:.88rem;min-height:38px;margin:0 0 10px;}';
  document.head.appendChild(css);

  function toast(msg) {
    var t = document.createElement('div'); t.className = 'sx-toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('on'); }, 10);
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 300); }, 2800);
  }
  function buildUrl(params) {
    var q = Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    var local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    var base = local ? SITE : location.origin + location.pathname.replace(/index\.html$/, '');
    return base + '?' + q;
  }
  function manualCopy(url) {   // آخر حلٍّ: الرابط محدَّد في حقل يُنسخ يدويّاً (متصفِّحات واتساب الداخليَّة تمنع الحافظة)
    var m = document.createElement('div'); m.className = 'sx-copy';
    m.innerHTML = '<div><b>انسخ الرابط المباشر:</b><input readonly value="' + esc(url) + '"><button type="button" data-a="c">نسخ</button><button type="button" class="g" data-a="x">إغلاق</button></div>';
    document.body.appendChild(m);
    var inp = m.querySelector('input'); inp.focus(); inp.setSelectionRange(0, url.length);
    m.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (e.target === m || a === 'x') { m.remove(); return; }
      if (a === 'c') { inp.focus(); inp.setSelectionRange(0, url.length); var ok = false; try { ok = document.execCommand('copy'); } catch (er) {} if (ok) { m.remove(); toast('نُسخ الرابط المباشر'); } }
    });
  }
  function copyUrl(url) {
    var done = function () { toast('نُسخ الرابط المباشر — الصقه في واتساب أو أيِّ مكان'); };
    var legacy = function () {
      var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
      document.body.appendChild(ta); ta.focus(); ta.select(); try { ta.setSelectionRange(0, url.length); } catch (e) {}
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      if (ok) done(); else manualCopy(url);
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) navigator.clipboard.writeText(url).then(done, legacy);
    else legacy();
  }
  window.sxShare = function (params, title) {
    var url = buildUrl(params || {});
    var text = (title ? title + ' — ' : '') + 'منصَّة الأحياء التفاعليَّة للصف الحادي عشر';
    var touch = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (touch && navigator.share) {
      try {
        navigator.share({ title: text, text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copyUrl(url); });
        return;
      } catch (e) { /* يكمل إلى النسخ */ }
    }
    copyUrl(url);
  };

  // ربط الدروس بمخطَّطاتها التفاعليَّة (حسب الهدف والصفحة في كتاب الطالب)
  var DG_LESSON = {
    '1-2': ['animal-cell-lm-g11', 'plant-cell-lm-g11'],
    '1-4': ['animal-cell-em-g11', 'plant-cell-em-g11', 'mito-chloroplast-g11', 'cilium-structure-g11'],
    '1-5': ['bacterium-g11'], '1-6': ['virus-g11'],
    '2-2': ['glucose-rings-g11', 'maltose-sucrose-g11', 'starch-glycogen-g11', 'cellulose-g11'],
    '2-3': ['fatty-acids-sat-unsat-g11', 'triglyceride-phospholipid-g11'],
    '2-4': ['amino-acid-peptide-g11', 'haemoglobin-g11', 'collagen-g11'], '2-5': ['water-hbond-g11'],
    '3-2': ['enzyme-induced-fit-g11', 'activation-energy-g11'], '3-3': ['reaction-progress-g11'],
    '3-4': ['temperature-ph-g11', 'enzyme-concentration-g11'], '3-5': ['vmax-km-g11'],
    '3-6': ['enzyme-inhibition-g11'], '3-7': ['immobilised-enzymes-g11'],
    '4-1': ['chromosome-structure-g11'], '4-2': ['cell-cycle-g11'],
    '4-3': ['mitosis-stages-g11', 'early-prophase-cell-g11', 'kinetochore-microtubules-g11'],
    '4-4': ['chromosome-structure-g11'], '4-6': ['cancer-stages-g11']
  };
  function findDiagram(id) {
    var U = (window.G11_DATA || {}).unitDiagrams || {};
    for (var u in U) { var d = (U[u] || []).find(function (x) { return x.id === id; }); if (d) return { unit: parseInt(u, 10), d: d }; }
    return null;
  }
  window.dgLessonList = function (lessonId) { return (DG_LESSON[lessonId] || []).filter(function (id) { return !!findDiagram(id); }); };
  window.dgOpenLesson = function (lessonId) {
    var ids = window.dgLessonList(lessonId); if (!ids.length || typeof kbOpenDiagram !== 'function') return;
    kbOpenDiagram(findDiagram(ids[0]).unit, ids[0]);
    if (ids.length > 1) setTimeout(function () { toast('لهذا الدرس ' + ar(ids.length) + ' مخطَّطات — تجدها في الأزرار أعلى الرسم'); }, 600);
  };
  function dioList() { return (window.G11_DATA || {}).DIORAMAS || []; }
  window.dioLessonList = function (lessonId) { return dioList().filter(function (d) { return (d.lessons || []).indexOf(lessonId) !== -1; }).map(function (d) { return d.id; }); };
  window.dioOpenLesson = function (lessonId) { var ids = window.dioLessonList(lessonId); if (ids.length && typeof dioOpen === 'function') dioOpen(ids[0]); };

  // زرُّ «مشاركة رابط المخطَّط» تحت عنوان المخطَّط التفاعلي
  function dgShareBtn() {
    var bar = document.getElementById('dgTitleBar'); if (!bar) return;
    var b = document.getElementById('sxDgShare');
    var id = (typeof dgCurrentDiagramId !== 'undefined') ? dgCurrentDiagramId : null;
    if (!id) { if (b) b.style.display = 'none'; return; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'sxDgShare'; b.textContent = '🔗 مشاركة رابط المخطَّط'; bar.parentNode.insertBefore(b, bar.nextSibling); }
    b.style.display = '';
    var f = findDiagram(id);
    b.onclick = function () { window.sxShare({ d: id }, f ? f.d.title : 'مخطَّط تفاعلي'); };
  }
  if (typeof window.dgShowDiagram === 'function') {
    var origShow = window.dgShowDiagram;
    window.dgShowDiagram = function () { var r = origShow.apply(this, arguments); try { dgShareBtn(); } catch (e) {} return r; };
  }

  function handleDeepLink() {
    var p; try { p = new URLSearchParams(location.search); } catch (e) { return; }
    var dio = p.get('dio'), d = p.get('d'), ig = p.get('ig'), lesson = p.get('lesson');
    if (dio && /^[a-z0-9_-]{2,40}$/.test(dio)) {
      setTimeout(function () { if (typeof dioOpen === 'function') dioOpen(dio); }, 400);
    } else if (d && /^[a-z0-9-]{3,60}$/.test(d)) {
      var f = findDiagram(d);
      if (f && typeof kbOpenDiagram === 'function') setTimeout(function () { kbOpenDiagram(f.unit, d); }, 400);
    } else if (ig && /^[a-z0-9-]{2,40}$/i.test(ig)) {
      setTimeout(function () {
        var tab = document.querySelector('.nav-tab[data-tab="infographics"]'); if (tab) tab.click();
        setTimeout(function () { try { if (typeof igListByIds === 'function' && igListByIds([ig]).length) igOpenIds([ig]); } catch (e) {} }, 350);
      }, 400);
    } else if (lesson && /^[1-9]-\d{1,2}$/.test(lesson)) {
      setTimeout(function () {
        try {
          var unit = curriculumData.units.find(function (u) { return u.lessons.some(function (l) { return l.id === lesson; }); });
          if (!unit) return;
          var ct = document.querySelector('.nav-tab[data-tab="curriculum"]');
          if (ct && !ct.classList.contains('active')) ct.click();
          showLesson(String(unit.id), lesson);
        } catch (e) {}
      }, 400);
    }
  }
  if (document.readyState === 'complete') handleDeepLink(); else window.addEventListener('load', handleDeepLink);
})();

// ── نموذج الامتحان في تبويب «المواصفات» (2026-11-11) ──
// كتلة الثاني عشر (generateMockExam/toggleExamAnswers/startExamTimer) مبنيَّة على ٧٠ درجة و١٢ MCQ وأهداف AO3 للوحدات 6–9 فيحذفها البناء؛
// هنا تُعرض ورقة مولِّد الـ60 المفحوص (generateFinalExam70: 20/40، 24/24/12، أوزان الوحدات، 10 MCQ) داخل التبويب نفسه، بمؤقِّت ساعتين ونصف.
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  function $(id) { return document.getElementById(id); }
  window.generateMockExam = function () {
    var gen = $('generatedQuestions'), box = $('generatedExamContainer');
    if (!box || typeof generateFinalExam70 !== 'function') return;
    var keep = gen ? gen.innerHTML : null;       // ما في تبويب المولِّد يبقى كما هو
    var ok = false;
    try { generateFinalExam70(); ok = !!(gen && gen.querySelector('.exam-paper')); } catch (e) { console.error(e); }
    if (!ok) { if (gen && keep !== null) gen.innerHTML = keep; return; }
    box.innerHTML = gen.innerHTML;
    gen.innerHTML = keep;
    box.querySelectorAll('.exam-regen-btn').forEach(function (b) { b.setAttribute('onclick', 'generateMockExam()'); });
    box.style.display = 'block';
    ['btnPrintExam', 'btnRevealAns', 'btnTimerStart'].forEach(function (id) { var b = $(id); if (b) b.style.display = ''; });
    var pb = $('btnPrintExam'); if (pb && typeof printFinalExam === 'function') pb.setAttribute('onclick', 'printFinalExam()');
    var gb = $('btnGenExam'); if (gb) gb.textContent = '🎲 توليد امتحان آخر';
    setTimeout(function () { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  };
  window.toggleExamAnswers = function () {
    var d = document.querySelector('#generatedExamContainer details.exam-answer-key'); if (!d) return;
    d.open = !d.open; if (d.open) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  var timer = null, endAt = 0, TOTAL = 150 * 60;   // ساعتان ونصف (وثيقة التقويم ٢٠٢٦/٢٠٢٧)
  function fmt(sec) { var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return ar([h, m, s].map(function (x) { return (x < 10 ? '0' : '') + x; }).join(':')); }
  function tick() {
    var left = Math.max(0, Math.round((endAt - Date.now()) / 1000)), disp = $('examTimerDisplay');
    if (disp) { disp.textContent = '⏱ ' + fmt(left); disp.style.background = left <= 600 ? '#b71c1c' : '#d84315'; }
    if (left <= 0) { clearInterval(timer); timer = null; var b = $('btnTimerStart'); if (b) b.textContent = '⏱ بدء المؤقِّت (ساعتان ونصف)'; alert('⏰ انتهى زمن الامتحان (ساعتان ونصف).'); }
  }
  window.startExamTimer = function () {
    var b = $('btnTimerStart'), disp = $('examTimerDisplay');
    if (timer) {
      if (!confirm('إيقاف المؤقِّت وإعادته إلى البداية؟')) return;
      clearInterval(timer); timer = null;
      if (b) b.textContent = '⏱ بدء المؤقِّت (ساعتان ونصف)'; if (disp) { disp.textContent = '⏱ ' + fmt(TOTAL); disp.style.display = 'none'; }
      return;
    }
    endAt = Date.now() + TOTAL * 1000;
    if (disp) disp.style.display = 'block';
    if (b) b.textContent = '⏹ إيقاف المؤقِّت';
    tick(); timer = setInterval(tick, 1000);
  };
})();
