// Dark / Light Mode Toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (localStorage.getItem('khtk_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
    themeBtn.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      localStorage.setItem('khtk_theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });

    // Generic Local Image Upload with Preview + localStorage persistence
    function handleImageUpload(event, imgId, fallbackId, storageKey) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const dataUrl = e.target.result;
        const img = document.getElementById(imgId);
        const fb = document.getElementById(fallbackId);
        if (img) {
          img.src = dataUrl;
          img.classList.remove('hidden');
        }
        if (fb) fb.classList.add('hidden');
        try { localStorage.setItem(storageKey, dataUrl); } catch (err) {}
      };
      reader.readAsDataURL(file);
    }

    function restoreSavedImages() {
      const pairs = [
        ['step1-img', 'step1-ph', 'khtk_step1_v2'],
        ['step2-img', 'step2-ph', 'khtk_step2'],
        ['step3-img', 'step3-ph', 'khtk_step3']
      ];
      pairs.forEach(([imgId, fbId, key]) => {
        const saved = localStorage.getItem(key) || '';
        if (saved) {
          const img = document.getElementById(imgId);
          const fb = document.getElementById(fbId);
          if (img) { img.src = saved; img.classList.remove('hidden'); }
          if (fb) fb.classList.add('hidden');
        }
      });
    }

    // BOM Data (10 components, exact total 806.000đ)

    const bomEmbeddedImgs = {
      1: "module-01.jpg",
      2: "module-02.jpg",
      3: "module-03.jpg",
      4: "module-04.jpg",
      5: "module-05.jpg",
      6: "module-06.jpg",
      7: "module-07.png",
      8: "module-08.jpg",
      9: "module-09.jpg",
      10: "module-10.jpg"
    };

    const bomData = [
      { id: 1, group: 'robot', name: 'ESP32-S3-DevKitC N16R8', desc: 'Vi điều khiển xử lý trung tâm Robot AI, kết nối Wi-Fi & ngoại vi', qty: 1, price: '110.000đ', total: '110.000đ', badge: 'S3' },
      { id: 2, group: 'robot', name: 'Module Micro INMP441', desc: 'Micro kỹ thuật số giao tiếp I2S, thu nhận giọng nói', qty: 1, price: '100.000đ', total: '100.000đ', badge: 'MIC' },
      { id: 3, group: 'robot', name: 'Mạch khuếch đại MAX98357A', desc: 'Khuếch đại âm thanh số I2S (tối đa ~3,2W), phát ra loa', qty: 1, price: '100.000đ', total: '100.000đ', badge: 'AMP' },
      { id: 4, group: 'robot', name: 'Màn hình TFT 240×240', desc: 'Hiển thị biểu cảm khuôn mặt và trạng thái hoạt động của robot', qty: 1, price: '60.000đ', total: '180.000đ', badge: 'TFT' },
      { id: 5, group: 'robot', name: 'Động cơ Servo (MG90S)', desc: 'Tạo chuyển động cơ khí sinh động khi giao tiếp', qty: 1, price: '70.000đ', total: '70.000đ', badge: 'SRV' },
      { id: 6, group: 'ctrl', name: 'ESP32-C3 Super Mini', desc: 'Tiếp nhận lệnh điều khiển không dây qua Wi-Fi từ Robot AI', qty: 1, price: '30.000đ', total: '30.000đ', badge: 'C3' },
      { id: 7, group: 'ctrl', name: 'Module Relay (Rơ le)', desc: 'Đóng, ngắt 4 tải mô phỏng đèn, quạt, máy chiếu và ti vi', qty: 4, price: '30.000đ', total: '120.000đ', badge: 'RLY' },
      { id: 8, group: 'ctrl', name: 'Màn LCD I2C', desc: 'Mô phỏng ti vi trong mô hình phòng học', qty: 1, price: '10.000đ', total: '20.000đ', badge: 'LCD' },
      { id: 9, group: 'ctrl', name: 'Arduino Nano', desc: 'Điều khiển hiển thị màn hình LCD I2C', qty: 1, price: '60.000đ', total: '60.000đ', badge: 'NANO' },
      { id: 10, group: 'ctrl', name: 'Module nguồn LM2596', desc: 'Hạ áp DC-DC ổn định 5V cấp cho mạch điều khiển và relay', qty: 1, price: '16.000đ', total: '16.000đ', badge: '5V' }
    ];

    function renderBOM(list) {
      const tbody = document.getElementById('bom-tbody');
      tbody.innerHTML = list.map(item => {
        const key = 'khtk_bom_word_' + item.id;
        const saved = localStorage.getItem(key) || bomEmbeddedImgs[item.id] || '';
        const bgColor = item.group === 'robot' ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800' : 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800';
        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
            <td class="px-4 py-3 text-center font-mono text-xs text-slate-500">${item.id}</td>
            <td class="px-4 py-2.5">
              <div class="flex flex-col items-center justify-center gap-1.5 text-center">
                <div class="w-24 h-20 sm:w-28 sm:h-24 rounded-xl border border-slate-200 bg-white p-1 overflow-hidden flex items-center justify-center shrink-0">
                  <img id="bom-img-${item.id}" src="${saved || ''}" class="${saved ? '' : 'hidden'} w-full h-full object-contain object-center" alt="${item.name}" />
                  <span id="bom-ph-${item.id}" class="${saved ? 'hidden' : ''} font-mono font-extrabold text-[11px]">${item.badge}</span>
                </div>
                <label class="cursor-pointer text-[10px] font-semibold text-brand-700 dark:text-brand-300 hover:underline leading-tight">
                  Đổi ảnh
                  <input type="file" accept="image/*" class="hidden" onchange="handleImageUpload(event, 'bom-img-${item.id}', 'bom-ph-${item.id}', '${key}')" />
                </label>
              </div>
            </td>
            <td class="px-4 py-3 font-bold text-slate-900 dark:text-white">${item.name}</td>
            <td class="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">${item.desc}</td>
            <td class="px-4 py-3 text-center font-mono text-xs">${item.qty}</td>
            <td class="px-4 py-3 text-right font-mono text-xs text-slate-500 dark:text-slate-400">${item.price}</td>
            <td class="px-4 py-3 text-right font-mono text-xs font-bold text-brand-700 dark:text-brand-300">${item.total}</td>
          </tr>
        `;
      }).join('');
    }

    function filterBOM() {
      const q = document.getElementById('bom-search').value.toLowerCase();
      const grp = document.getElementById('bom-filter').value;
      const filtered = bomData.filter(item => {
        const matchQ = item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        const matchG = grp === 'all' || item.group === grp;
        return matchQ && matchG;
      });
      renderBOM(filtered);
    }

    // Troubleshooting Data (8 items from report)
    const troubleData = [
      { id: 1, err: 'Robot không kết nối được với mạng Wi-Fi, dẫn đến không thể giao tiếp với máy chủ AI.', fix: 'Kiểm tra lại tên, mật khẩu Wi-Fi và các thông số cài đặt kết nối của robot.' },
      { id: 2, err: 'Robot đôi lúc nhận diện không đúng nội dung câu hỏi hoặc câu lệnh khi có nhiều tiếng ồn.', fix: 'Điều chỉnh vị trí đặt micro, hạn chế tiếng ồn xung quanh và nói rõ ràng hơn.' },
      { id: 3, err: 'Âm thanh phát ra từ loa nhỏ hoặc chưa rõ ràng.', fix: 'Kiểm tra lại dây kết nối giữa mạch MAX98357A và loa, điều chỉnh âm lượng phù hợp.' },
      { id: 4, err: 'Màn hình không hiển thị hoặc hiển thị sai nội dung.', fix: 'Kiểm tra lại sơ đồ kết nối, các chân tín hiệu và thông số màn hình trong chương trình.' },
      { id: 5, err: 'Chuyển động robot chưa tự nhiên, góc quay hai động cơ Servo chưa phù hợp cơ khí.', fix: 'Hiệu chỉnh lại góc quay và tốc độ chuyển động của động cơ Servo trong chương trình.' },
      { id: 6, err: 'ESP32-C3 Super Mini không nhận được lệnh điều khiển từ Robot AI.', fix: 'Kiểm tra kết nối Wi-Fi, địa chỉ IP và chỉnh sửa lại chương trình truyền nhận giữa 2 vi điều khiển.' },
      { id: 7, err: 'Các rơ le đóng, ngắt không đúng với yêu cầu điều khiển của người sử dụng.', fix: 'Kiểm tra lại chân kết nối, mức tín hiệu điều khiển rơ le và nội dung code từng thiết bị.' },
      { id: 8, err: 'Robot đôi lúc bị khởi động lại khi động cơ Servo hoạt động.', fix: 'Kiểm tra khả năng cấp dòng của bộ nguồn, chỉnh lại điện áp đầu ra module LM2596.' }
    ];

    function renderTrouble() {
      document.getElementById('trouble-list').innerHTML = troubleData.map(t => `
        <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex gap-3.5">
          <div class="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${t.id}</div>
          <div class="space-y-1">
            <div class="text-sm font-bold text-slate-900 dark:text-white leading-snug">${t.err}</div>
            <div class="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed"><strong>Cách sửa:</strong> ${t.fix}</div>
          </div>
        </div>
      `).join('');
    }

    // Simulator Controller
    const deviceState = { light: false, fan: false, proj: false, tv: false };
    const deviceNames = { light: 'Đèn chiếu sáng (Relay 1)', fan: 'Quạt điện (Relay 2)', proj: 'Máy chiếu (Relay 3)', tv: 'Ti vi LCD (Relay 4)' };

    function animateRobot(statusText, replyText) {
      const head = document.getElementById('sim-robot-head');
      head.classList.remove('robot-tilt');
      void head.offsetWidth;
      head.classList.add('robot-tilt');

      const pkt = document.getElementById('wifi-packet');
      pkt.classList.remove('hidden', 'packet-dot');
      void pkt.offsetWidth;
      pkt.classList.add('packet-dot');

      document.getElementById('sim-status').textContent = statusText;
      document.getElementById('sim-response').textContent = replyText;
    }

    function applyCardStyle(type, isOn) {
      const card = document.getElementById('card-' + type);
      const badge = document.getElementById('badge-' + type);
      const wrap = document.getElementById('wrap-' + type);
      const svg = document.getElementById('svg-' + type);

      const palette = {
        light: { border: 'border-amber-400 dark:border-amber-500', badge: 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200', wrap: 'bg-amber-100 dark:bg-amber-900/40', icon: 'text-amber-500' },
        fan:   { border: 'border-emerald-400 dark:border-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200', wrap: 'bg-emerald-100 dark:bg-emerald-900/40', icon: 'text-emerald-500' },
        proj:  { border: 'border-indigo-400 dark:border-indigo-500', badge: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200', wrap: 'bg-indigo-100 dark:bg-indigo-900/40', icon: 'text-indigo-500' },
        tv:    { border: 'border-sky-400 dark:border-sky-500', badge: 'bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200', wrap: 'bg-sky-100 dark:bg-sky-900/40', icon: 'text-sky-500' }
      }[type];

      if (isOn) {
        card.className = `text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 ${palette.border} shadow-md transition-all flex flex-col justify-between`;
        badge.className = `px-2.5 py-0.5 rounded-full text-[11px] font-bold ${palette.badge}`;
        badge.textContent = 'ĐANG BẬT';
        wrap.className = `w-12 h-12 rounded-xl ${palette.wrap} flex items-center justify-center transition`;
        svg.setAttribute('class', `w-7 h-7 ${palette.icon}` + (type === 'fan' ? ' fan-spin' : ''));
      } else {
        card.className = `text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 shadow-sm transition-all flex flex-col justify-between`;
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500';
        badge.textContent = 'ĐANG TẮT';
        wrap.className = 'w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center transition';
        svg.setAttribute('class', 'w-7 h-7 text-slate-400');
      }
    }

    function syncSchematic(type, isOn) {
      // Sync interactive circuit schematic
      const wireEl = document.getElementById('wire-' + type);
      const lwireEl = document.getElementById('load-wire-' + type);
      const rlyEl = document.getElementById('sch-rly-' + type);
      const loadEl = document.getElementById('sch-load-' + type);
      const stEl = document.getElementById('sch-st-' + type);
      if (wireEl && lwireEl && rlyEl && loadEl && stEl) {
        if (isOn) {
          wireEl.setAttribute('stroke', '#38bdf8');
          lwireEl.setAttribute('stroke', '#34d399');
          rlyEl.setAttribute('stroke', '#34d399');
          rlyEl.setAttribute('fill', '#064e3b');
          loadEl.setAttribute('stroke', '#34d399');
          loadEl.setAttribute('fill', '#065f46');
          stEl.textContent = 'ON • CLOSED';
          stEl.setAttribute('fill', '#6ee7b7');
        } else {
          wireEl.setAttribute('stroke', '#475569');
          lwireEl.setAttribute('stroke', '#475569');
          rlyEl.setAttribute('stroke', '#475569');
          rlyEl.setAttribute('fill', '#1e293b');
          loadEl.setAttribute('stroke', '#475569');
          loadEl.setAttribute('fill', '#0f172a');
          stEl.textContent = 'OFF • OPEN';
          stEl.setAttribute('fill', '#94a3b8');
        }
      }
}

    function toggleDevice(type) {
      deviceState[type] = !deviceState[type];
      applyCardStyle(type, deviceState[type]);
      syncSchematic(type, deviceState[type]);
      const action = deviceState[type] ? 'BẬT' : 'TẮT';
      animateRobot(
        `Đã ${action.toLowerCase()} ${type}`,
        `"Đã nhận lệnh! Đang gửi tín hiệu Wi-Fi tới ESP32-C3 Super Mini để ${action} ${deviceNames[type]}."`
      );
    }

    function setAllDevices(state) {
      Object.keys(deviceState).forEach(k => {
        deviceState[k] = state;
        applyCardStyle(k, state);
        syncSchematic(k, state);
      });
      const action = state ? 'BẬT TẤT CẢ' : 'TẮT TẤT CẢ';
      animateRobot(
        state ? 'Đã bật toàn bộ' : 'Đã tắt toàn bộ',
        `"Đã gửi lệnh Wi-Fi tới ESP32-C3 để ${action} 4 thiết bị trên mô hình phòng học."`
      );
    }

    function sendQuickCommand(mode) {
      if (mode === 'ask') {
        animateRobot(
          'Đang trả lời AI',
          '"Định luật Ohm phát biểu rằng cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây: I = U / R."'
        );
      }
    }

    // Initialize
    renderBOM(bomData);
    renderTrouble();
    restoreSavedImages();
