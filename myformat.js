window.storyFormat({
  "name": "myformat",
  "version": "0.3.0",
  "source": `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta charset="utf-8">
    <title>{{STORY_NAME}}</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.3/open-dyslexic-regular.min.css">
    <style>
      :root {
        --bg-color: #f5f5f5;
        --text-color: #333;
        --passage-bg: white;
        --link-color: #2c5aa0;
        --link-hover: #1a3a6e;
        --bar-bg: #2a2a2a;
        --bar-text: #fff;
        --accent: #c8452e;
      }

      body.dark-mode {
        --bg-color: #1a1a1a;
        --text-color: #e0e0e0;                  
        --passage-bg: #2a2a2a;
        --link-color: #7aaedf;
        --link-hover: #a8ccee;
        --accent: #e87d6a;
      }

      body {
        margin: 0;
        padding: 20px;
        padding-bottom: 80px;
        font-family: Georgia, serif;
        font-size: 18px;
        line-height: 1.6;
        color: var(--text-color);
        background-color: var(--bg-color);
      }

      tw-passage {
        display: block;
        max-width: 700px;
        margin: 0 auto;
        padding: 40px;
        background: var(--passage-bg);
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        border-radius: 8px;
        animation: fadeIn 0.4s ease-in;
        line-height: 1.50;
        min-height: calc(100vh - 140px);
        box-sizing: border-box;
        text-align: justify;
      }

      tw-passage p {
        margin: 0 0 1em 0;
      }

      tw-passage p:last-child {
        margin-bottom: 0;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes spin {
        0%   { transform: rotate(0deg); }
        4%   { transform: rotate(-15deg); }
        8%   { transform: rotate(90deg); }
        65%  { transform: rotate(280deg); }
        100% { transform: rotate(315deg); }
      }

      @keyframes spin-back {
        0%   { transform: rotate(0deg); }
        4%   { transform: rotate(15deg); }
        8%   { transform: rotate(-90deg); }
        65%  { transform: rotate(-280deg); }
        100% { transform: rotate(-360deg); }
      }

      a {
        color: var(--link-color);
        text-decoration: none;
        border-bottom: 1px solid var(--link-color);
        transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;
      }

      a:hover {
        color: var(--accent);
        border-bottom-color: var(--accent);
        background-color: transparent;
      }

      h1, h2, h3 {
        color: var(--text-color);
        margin-top: 1.5em;
      }
      
      h1 { font-size: 2em; }
      h2 { font-size: 1.5em; }
      h3 { font-size: 1.2em; }

      #ui-bar.bar-hidden { display: none; }
      body:has(#ui-bar.bar-hidden) { padding-bottom: 0; }

      /* BOTTOM BAR */
      #ui-bar {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
      }

      #ui-bar-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 20px;
        height: 44px;
        background: var(--bar-bg);
        border-top: 1px solid #444;
        cursor: pointer;
      }

      #ui-bar-title {
        color: var(--bar-text);
        font-size: 0.9em;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      #ui-bar-chapter {
        color: var(--bar-text);
        font-size: 0.9em;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        opacity: 0.7;
      }

      #ui-bar-chapter:not(:empty)::before {
        content: " / ";
      }

      #ui-bar-toggle-btn {
        background: none;
        border: none;
        cursor: crosshair;
        padding: 0;
        width: 22px;
        height: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .ui-bar-icon {
        display: block;
        width: 18px;
        height: 18px;
        background: var(--bar-text);
        clip-path: polygon(100% 50%, 57.07% 57.07%, 50% 100%, 42.93% 57.07%, 0% 50%, 42.93% 42.93%, 50% 0%, 57.07% 42.93%);
        animation: spin-back 0.5s linear;
        transition: background 0.3s;
      }

      #ui-bar.active .ui-bar-icon {
        animation: spin 0.5s linear forwards;
      }

      #ui-bar-header:hover .ui-bar-icon {
        transform: scale(1.4);
        background: var(--accent);
      }

      #ui-bar-items {
        background: var(--bar-bg);
        overflow: hidden;
        max-height: 0;
        transition: max-height 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        border-top: 1px solid #444;
      }

      #ui-bar.active #ui-bar-items {
        max-height: 180px;
      }

      .ui-bar-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16px 28px;
        color: var(--bar-text);
        font-size: 0.75em;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        cursor: pointer;
        border: none;
        background: none;
        position: relative;
        transition: color 0.2s, background 0.2s;
        text-decoration: none;
      }

      .ui-bar-item.has-dot::after {
        content: '';
        position: absolute;
        top: 6px;
        right: 8px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 5px var(--accent);
        pointer-events: none;
      }

      .ui-bar-item:hover {
        color: #aac8ef;
        background: rgba(255,255,255,0.05);
      }

      /* MODAL STYLES */
      .modal-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        z-index: 2000;
        align-items: center;
        justify-content: center;
      }
      
      .modal-overlay.active {
        display: flex;
      }
      
      .modal {
        background: var(--passage-bg);
        border-radius: 8px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
      }

      .modal-header {
        padding: 20px;
        border-bottom: 1px solid var(--grey);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .modal-header h2 {
        margin: 0;
        color: var(--text-color);
        font-size: 1.5em;
      }

      .modal-close {
        background: none;
        border: none;
        font-size: 28px;
        cursor: pointer;
        color: color-mix(in srgb, var(--text-color) 60%, transparent);
        padding: 0;
        width: 30px;
        height: 30px;
        line-height: 1;
      }

      .modal-close:hover {
        color: var(--text-color);
      }

      .modal-body {
        padding: 20px;
      }

      .save-slot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 15px;
        margin: 10px 0;
        background: color-mix(in srgb, var(--passage-bg) 85%, var(--text-color) 8%);
        border-radius: 4px;
        border: 1px solid var(--grey);
      }

      .save-slot.empty {
        background: var(--passage-bg);
      }

      .save-slot.autosave {
        border-color: var(--accent);
        border-width: 1px;
      }

      .save-slots-divider {
        font-family: 'Roboto Mono', monospace;
        font-size: 0.65em;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--text-color) 40%, transparent);
        margin: 16px 0 4px;
      }

      .save-info {
        flex: 1;
      }

      .save-info .save-title {
        font-weight: bold;
        color: var(--text-color);
      }

      .save-info .save-details {
        font-size: 0.9em;
        color: color-mix(in srgb, var(--text-color) 60%, transparent);
        margin-top: 4px;
      }
      
      .save-actions {
        display: flex;
        gap: 8px;
      }
      
      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
      }
      
      .btn-primary {
        background: #2c5aa0;
        color: white;
      }
      
      .btn-primary:hover {
        background: #1a3a6e;
      }
      
      .btn-danger {
        background: #d9534f;
        color: white;
      }
      
      .btn-danger:hover {
        background: #c9302c;
      }
      
      .btn-secondary {
        background: #6c757d;
        color: white;
      }
      
      .btn-secondary:hover {
        background: #5a6268;
      }
      
      .modal-footer {
        padding: 20px;
        border-top: 1px solid var(--grey);
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      
      .modal-footer .btn {
        flex: 1;
        min-width: 150px;
      }

      /* TEXTBOX STYLES */
      .story-textbox {
        padding: 8px 12px;
        font-size: 16px;
        border: 2px solid #ddd;
        border-radius: 4px;
        font-family: Georgia, serif;
        transition: border-color 0.2s;
        min-width: 200px;
      }

      .story-textbox:focus {
        outline: none;
        border-color: #2c5aa0;
      }

      /* BUTTON STYLES */
      .story-button {
        display: inline-block;
        padding: 10px 20px;
        margin: 8px 4px;
        background: #2c5aa0;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        font-family: Georgia, serif;
        cursor: pointer;
        transition: background 0.2s;
      }

      .story-button:hover {
        background: #1a3a6e;
      }

      /* RADIO STYLES */
      .story-radio-label {
        display: block;
        margin: 4px 0;
        cursor: pointer;
      }

      .story-radio {
        cursor: pointer;
        margin-right: 6px;
      }

      /* SETTINGS MODAL */
      .settings-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 0;
        border-bottom: 1px solid var(--grey);
      }

      .settings-row:last-child {
        border-bottom: none;
      }

      .settings-row label {
        font-weight: bold;
      }

      .settings-select {
        padding: 6px 10px;
        border: 1px solid #888;
        border-radius: 4px;
        background: var(--passage-bg);
        color: var(--text-color);
        font-size: 14px;
        cursor: pointer;
        min-width: 130px;
      }

      /* CSS toggle switch */
      .theme-switch {
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        font-weight: normal;
      }

      .theme-switch input { display: none; }

      .theme-switch-slider {
        position: relative;
        width: 44px;
        height: 24px;
        background: #ccc;
        border-radius: 24px;
        transition: background 0.3s;
        flex-shrink: 0;
      }

      .theme-switch-slider::before {
        content: '';
        position: absolute;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: white;
        top: 3px;
        left: 3px;
        transition: transform 0.3s;
      }

      .theme-switch input:checked + .theme-switch-slider {
        background: #2c5aa0;
      }

      .theme-switch input:checked + .theme-switch-slider::before {
        transform: translateX(20px);
      }

      /* NOTIFY TOAST */
      #notify-toast {
        position: fixed;
        bottom: 60px;
        right: 20px;
        background: rgba(20, 20, 20, 0.92);
        color: #fff;
        padding: 10px 18px;
        border-left: 3px solid rgba(255,255,255,0.35);
        border-radius: 4px;
        font-size: 0.8em;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        z-index: 3000;
        pointer-events: none;
        opacity: 0;
        transform: translateY(6px);
        transition: opacity 0.3s ease, transform 0.3s ease;
      }

      #notify-toast.visible {
        opacity: 1;
        transform: translateY(0);
      }

      body:has(#ui-bar.bar-hidden) #notify-toast {
        bottom: 20px;
      }

      /* ── METER ──────────────────────────────────────────── */
      .meter-wrap {
        display: block;
      }
      .meter-back {
        position: relative;
        border-radius: 3px;
        overflow: hidden;
      }
      .meter-fill {
        height: 100%;
        border-radius: 3px;
      }
      .meter-label {
        font-size: 0.75em;
        margin-top: 3px;
        text-align: center;
        letter-spacing: 0.05em;
      }

      /* ── RESPONSIVE ─────────────────────────────────────── */
      @media (max-width: 700px) {
        body {
          padding: 8px;
          padding-bottom: 80px;
          font-size: 16px;
        }

        tw-passage {
          padding: 20px 16px;
          border-radius: 4px;
          box-shadow: none;
        }

        .ui-bar-item {
          padding: 12px 16px;
          font-size: 0.7em;
        }

        #ui-bar.active #ui-bar-items {
          max-height: 220px;
        }

        .modal {
          width: 95%;
          max-height: 90vh;
          border-radius: 6px;
        }

        .save-slot {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }

        .save-actions {
          width: 100%;
          justify-content: flex-end;
        }

        .modal-footer {
          flex-direction: column;
        }

        .modal-footer .btn {
          min-width: 0;
        }

        .story-textbox {
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .story-button {
          padding: 12px 20px;
          font-size: 15px;
        }
      }

      @media (max-width: 400px) {
        tw-passage {
          padding: 16px 12px;
          border-radius: 0;
        }

        body {
          padding: 0;
          padding-bottom: 80px;
        }
      }
    </style>
  </head>
  <body>
    {{STORY_DATA}}

    <!-- Bottom Bar -->
    <div id="ui-bar">
      <div id="ui-bar-header">
        <div style="display:flex;align-items:center;gap:0">
          <span id="ui-bar-title">{{STORY_NAME}}</span><span id="ui-bar-chapter"></span>
        </div>
        <button id="ui-bar-toggle-btn" title="Toggle menu"><span class="ui-bar-icon"></span></button>
      </div>
      <div id="ui-bar-items">
        <!-- populated by UIBar.setup() -->
      </div>
    </div>

    <!-- Save Modal -->
    <div id="save-modal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h2>Save & Load</h2>
          <button class="modal-close" onclick="window.UIBar.closeSaves()">&times;</button>
        </div>
        <div class="modal-body" id="save-slots">
          <!-- Save slots will be generated here -->
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="window.SaveSystem.saveToFile()">💾 Save to Disk</button>
          <button class="btn btn-secondary" onclick="window.SaveSystem.loadFromFile()">📂 Load from Disk</button>
          <button class="btn btn-danger" onclick="window.SaveSystem.deleteAll()">🗑️ Delete All</button>
        </div>
      </div>
    </div>
    
    <!-- Settings Modal -->
    <div id="settings-modal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h2>Settings</h2>
          <button class="modal-close" onclick="window.UIBar.closeSettings()">&times;</button>
        </div>
        <div class="modal-body">
          <div class="settings-row">
            <label>Font Size</label>
            <select id="settings-size-select" class="settings-select"
                    onchange="window.SettingsSystem.setFontSize(this.value)">
              <option value="small">Small</option>
              <option value="normal">Normal</option>
              <option value="large">Large</option>
            </select>
          </div>
          <div class="settings-row">
            <label>Font</label>
            <select id="settings-font-select" class="settings-select"
                    onchange="window.SettingsSystem.setFont(this.value)">
              <option value="story-default">Story Default</option>
              <option value="serif">Serif</option>
              <option value="sans">Sans-serif</option>
              <option value="dyslexic">Dyslexic</option>
            </select>
          </div>
          <div class="settings-row">
            <label>Theme</label>
            <label class="theme-switch">
              <input type="checkbox" id="settings-theme-toggle"
                     onchange="window.SettingsSystem.setTheme(this.checked ? 'dark' : 'light')">
              <span class="theme-switch-slider"></span>
              <span class="theme-switch-label">Dark Mode</span>
            </label>
          </div>
          <div class="settings-row">
            <label>Fullscreen</label>
            <label class="theme-switch">
              <input type="checkbox" id="settings-fullscreen-toggle"
                     onchange="window.SettingsSystem.setFullscreen(this.checked)">
              <span class="theme-switch-slider"></span>
              <span class="theme-switch-label">Fullscreen</span>
            </label>
          </div>
          <div class="settings-row">
            <label>Quick Time Events</label>
            <label class="theme-switch">
              <input type="checkbox" id="settings-qte-toggle" checked
                     onchange="window.SettingsSystem.setQTE(this.checked)">
              <span class="theme-switch-slider"></span>
              <span class="theme-switch-label">Enabled</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <div id="notify-toast"></div>
    <input type="file" id="load-file-input" style="display: none" accept=".json">
    <script>
      (function(window) {
        console.log('Story format loaded - v0.1.1');

        window.example = {};
        
        window.example.variables = {};
        window.example.visits = {};
        window.example.currentPassage = null;
        window.example.history = [];
        window.example._goingBack = false;

        window.example.config = {
          autosave: 'always'  // 'always' | 'tagged'
        };

        window.example.tempVariables = {};

        window.example.getTemp = function(name) {
          let scope = example.tempVariables[example.currentPassage] || {};
          let val = scope[name];
          return val !== undefined ? val : '';
        }

        window.example.setTemp = function(name, value) {
          if (!example.tempVariables[example.currentPassage]) {
            example.tempVariables[example.currentPassage] = {};
          }
          example.tempVariables[example.currentPassage][name] = value;
        }

        window.example.unsetTemp = function(name) {
          if (example.tempVariables[example.currentPassage]) {
            delete example.tempVariables[example.currentPassage][name];
          }
        }

        window.example.getVar = function(prefix, name) {
          return prefix === '_' ? example.getTemp(name) : example.get(name);
        }

        window.example.setVar = function(prefix, name, value) {
          if (prefix === '_') example.setTemp(name, value);
          else example.set(name, value);
        }

        window.example.unsetVar = function(prefix, name) {
          if (prefix === '_') example.unsetTemp(name);
          else example.unset(name);
        }

        window.example.set = function(name, value) {
          example.variables[name] = value;
        }
        
        window.example.get = function(name) {
          return example.variables[name];
        }
        
        window.example.unset = function(name) {
          delete example.variables[name];
        }
        
        window.example.trackVisit = function(passageName) {
          if (!example.visits[passageName]) {
            example.visits[passageName] = 0;
          }
          example.visits[passageName]++;
        }
        
        window.example.visited = function(passageName) {
          return example.visits[passageName] || 0;
        }
        
        window.example.random = function(min, max) {
          return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        window.example.goBack = function() {
          if (example.history.length === 0) return;
          let prev = example.history.pop();
          let passage = example.findPassageByName(prev);
          if (passage) {
            example._goingBack = true;
            example.showPassage(passage);
          }
        }

        window.example.buttonAction = function(varExpr, valueExpr) {
          let prefix = varExpr[0];
          let varName = varExpr.substring(1);
          let value = String(valueExpr);
          let evalValue;
          try {
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith("'") && value.endsWith("'"))) {
              evalValue = value.slice(1, -1);
            } else if (value === 'true') {
              evalValue = true;
            } else if (value === 'false') {
              evalValue = false;
            } else if (/[+\\-*\\/()$]/.test(value)) {
              let expression = value.replace(/\\$(\\w+)/g, function(m, v) {
                let varValue = example.get(v);
                return varValue !== undefined ? varValue : 0;
              });
              evalValue = eval(expression);
            } else if (!isNaN(value)) {
              evalValue = Number(value);
            } else {
              evalValue = value;
            }
          } catch(e) {
            evalValue = valueExpr;
          }
          example.setVar(prefix, varName, evalValue);
        }

        window.example.evaluateCondition = function(prefix, varName, operator, value) {
          let varValue = example.getVar(prefix, varName);
          let compareValue = value.trim();

          // Check if compareValue is itself a variable (starts with $ or _)
          if (compareValue.startsWith('$')) {
            compareValue = example.get(compareValue.substring(1));
          } else if (compareValue.startsWith('_')) {
            compareValue = example.getTemp(compareValue.substring(1));
          }
          // Otherwise parse as before
          else if ((compareValue.startsWith('"') && compareValue.endsWith('"')) || 
              (compareValue.startsWith("'") && compareValue.endsWith("'"))) {
            compareValue = compareValue.slice(1, -1);
          } else if (compareValue === 'true') {
            compareValue = true;
          } else if (compareValue === 'false') {
            compareValue = false;
          } else if (!isNaN(compareValue)) {
            compareValue = Number(compareValue);
          }
          switch(operator) {
            case 'is':
              return varValue == compareValue;
            case 'is not':
              return varValue != compareValue;
            case '>':
              return Number(varValue) > Number(compareValue);
            case '<':
              return Number(varValue) < Number(compareValue);
            case '>=':
              return Number(varValue) >= Number(compareValue);
            case '<=':
              return Number(varValue) <= Number(compareValue);
          }
          return false;
        }

        window.example.resolveExpr = function(expr) {
          expr = expr.trim().replace(/^\\(|\\)$/g, '').trim();
          let tokens = expr.split(/\\s*([+\\-*\\/])\\s*/);
          let values = [], ops = [];
          for (let i = 0; i < tokens.length; i++) {
            if (i % 2 === 0) {
              let t = tokens[i].trim();
              if (t.startsWith('$')) values.push(Number(example.get(t.substring(1))) || 0);
              else if (t.startsWith('_')) values.push(Number(example.getTemp(t.substring(1))) || 0);
              else values.push(Number(t) || 0);
            } else { ops.push(tokens[i]); }
          }
          let result = values[0];
          for (let i = 0; i < ops.length; i++) {
            if (ops[i] === '+') result += values[i+1];
            else if (ops[i] === '-') result -= values[i+1];
            else if (ops[i] === '*') result *= values[i+1];
            else if (ops[i] === '/') result /= values[i+1];
          }
          return result;
        };

        window.example.evaluateSingleCondition = function(condStr) {
          condStr = condStr.trim();
          let vm = condStr.match(/^visited "(.*?)" (is not|is|>=|<=|>|<) (\\d+)$/);
          if (vm) {
            let count = example.visited(vm[1]);
            let val = Number(vm[3]);
            switch(vm[2]) {
              case 'is': return count == val;
              case 'is not': return count != val;
              case '>=': return count >= val;
              case '<=': return count <= val;
              case '>': return count > val;
              case '<': return count < val;
            }
            return false;
          }
          let cm = condStr.match(/^([\\$_])(\\w+) (is not|is|>=|<=|>|<) (.+)$/);
          if (cm) return example.evaluateCondition(cm[1], cm[2], cm[3], cm[4].trim());
          // Arithmetic expression: ($var + $var2) op value  OR  $var + $var2 op value
          let am = condStr.match(/^(\\([^)]+\\)|[\\$_][\\w]+(?:\\s*[+\\-*\\/]\\s*[\\$_\\d][\\w]*)*)\\s*(is not|is|>=|<=|>|<)\\s*(.+)$/);
          if (am) {
            let left = example.resolveExpr(am[1]);
            let right = am[3].trim();
            if (!isNaN(right)) right = Number(right);
            else if (right.startsWith('$')) right = Number(example.get(right.substring(1))) || 0;
            else if (right.startsWith('_')) right = Number(example.getTemp(right.substring(1))) || 0;
            switch(am[2]) {
              case 'is': return left == right;
              case 'is not': return left != right;
              case '>=': return left >= right;
              case '<=': return left <= right;
              case '>': return left > right;
              case '<': return left < right;
            }
          }
          return false;
        };

        window.example.evaluateCompoundCondition = function(condStr) {
          let parts = condStr.trim().split(/\\s+(and|or|nor)\\s+/i);
          if (parts.length === 1) return example.evaluateSingleCondition(parts[0]);
          let results = [], ops = [];
          for (let i = 0; i < parts.length; i++) {
            if (i % 2 === 0) results.push(example.evaluateSingleCondition(parts[i].trim()));
            else ops.push(parts[i].toLowerCase());
          }
          let combined = results[0];
          for (let i = 0; i < ops.length; i++) {
            if (ops[i] === 'and') combined = combined && results[i + 1];
            else if (ops[i] === 'or') combined = combined || results[i + 1];
            else if (ops[i] === 'nor') combined = !(combined || results[i + 1]);
          }
          return combined;
        };

        window.example.parse = function parse(result) {
          console.log('=== PARSE START ===');
          
          // Convert HTML entities first
          result = result.replace(/&lt;/g, "<");
          result = result.replace(/&gt;/g, ">");
          result = result.replace(/&amp;/g, "&");
          result = result.replace(/&quot;/g, '"');
          result = result.replace(/&#39;/g, "'");

          // Process script tags
          result = result.replace(/<script>([\\s\\S]*?)<\\/script>/g, function(match, target) {
            eval(target);
            return "";
          });

          // Sequential processing loop
          let changed = true;
          let maxIterations = 200;
          let iterations = 0;
          
          while (changed && iterations < maxIterations) {
            changed = false;
            iterations++;
            
            let firstCommandPos = -1;
            let firstCommandType = null;
            let firstCommandMatch = null;
            
            // Check for {include}
            let includeMatch = result.match(/\\{include "([^"]+)"\\}/);
            if (includeMatch && (firstCommandPos === -1 || result.indexOf(includeMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(includeMatch[0]);
              firstCommandType = 'include';
              firstCommandMatch = includeMatch;
            }

            // Check for {random}
            let randomMatch = result.match(/\\{random ([\\$_])(\\w+) from (\\d+) to (\\d+)\\}/);
            if (randomMatch && (firstCommandPos === -1 || result.indexOf(randomMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(randomMatch[0]);
              firstCommandType = 'random';
              firstCommandMatch = randomMatch;
            }

            // Check for {dice} — {dice $var NdM}
            let diceMatch = result.match(/\\{dice ([\\$_])(\\w+) (\\d+)d(\\d+)\\}/);
            if (diceMatch && (firstCommandPos === -1 || result.indexOf(diceMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(diceMatch[0]);
              firstCommandType = 'dice';
              firstCommandMatch = diceMatch;
            }

            // Check for {set}
            let setMatch = result.match(/\\{set ([\\$_])(\\w+) to ([^}]+)\\}/);
            if (setMatch && (firstCommandPos === -1 || result.indexOf(setMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(setMatch[0]);
              firstCommandType = 'set';
              firstCommandMatch = setMatch;
            }

            // Check for {unset}
            let unsetMatch = result.match(/\\{unset ([\\$_])(\\w+)\\}/);
            if (unsetMatch && (firstCommandPos === -1 || result.indexOf(unsetMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(unsetMatch[0]);
              firstCommandType = 'unset';
              firstCommandMatch = unsetMatch;
            }

            // Check for {if} (variable conditional) — depth-aware to handle nested {if} blocks
            (function() {
              let headerM = result.match(/\\{if ([^}]+)\\}/);
              if (!headerM) return;
              let start = result.indexOf(headerM[0]);
              let pos = start + headerM[0].length;
              let depth = 1;
              while (pos < result.length) {
                if (result.startsWith('{if ', pos)) { depth++; }
                else if (result.startsWith('{endif}', pos)) { depth--; if (depth === 0) break; }
                pos++;
              }
              if (depth === 0) {
                let content = result.substring(start + headerM[0].length, pos);
                let fullMatch = result.substring(start, pos + 7);
                let ifMatch = [fullMatch, headerM[1], content];
                if (firstCommandPos === -1 || start < firstCommandPos) {
                  firstCommandPos = start;
                  firstCommandType = 'if';
                  firstCommandMatch = ifMatch;
                }
              }
            })();

            // Check for {if visited} — depth-aware
            (function() {
              let headerM = result.match(/\\{if visited "(.*?)" (is not|is|>=|<=|>|<) (\\d+)\\}/);
              if (!headerM) return;
              let start = result.indexOf(headerM[0]);
              let pos = start + headerM[0].length;
              let depth = 1;
              while (pos < result.length) {
                if (result.startsWith('{if ', pos)) { depth++; }
                else if (result.startsWith('{endif}', pos)) { depth--; if (depth === 0) break; }
                pos++;
              }
              if (depth === 0) {
                let content = result.substring(start + headerM[0].length, pos);
                let fullMatch = result.substring(start, pos + 7);
                let visitedIfMatch = [fullMatch, headerM[1], headerM[2], headerM[3], content];
                if (firstCommandPos === -1 || start < firstCommandPos) {
                  firstCommandPos = start;
                  firstCommandType = 'visited-if';
                  firstCommandMatch = visitedIfMatch;
                }
              }
            })();
            
            // Check for {textbox}
            let textboxMatch = result.match(/\\{textbox \\$(\\w+) "(.*?)"\\}/);
            if (textboxMatch && (firstCommandPos === -1 || result.indexOf(textboxMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(textboxMatch[0]);
              firstCommandType = 'textbox';
              firstCommandMatch = textboxMatch;
            }

            // Check for {button} with set (supports multiple: set $a to x set _b to y ...)
            let buttonSetMatch = result.match(/\\{button "(.*?)"((?:\\s+set [\\$_]\\w+ to (?:(?! set [\\$_]| ->).)+)+)\\s*->\\s*"(.*?)"\\}/);
            if (buttonSetMatch && (firstCommandPos === -1 || result.indexOf(buttonSetMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(buttonSetMatch[0]);
              firstCommandType = 'button-set';
              firstCommandMatch = buttonSetMatch;
            }

            // Check for {button} without set
            let buttonMatch = result.match(/\\{button "(.*?)" -> "(.*?)"\\}/);
            if (buttonMatch && (firstCommandPos === -1 || result.indexOf(buttonMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(buttonMatch[0]);
              firstCommandType = 'button';
              firstCommandMatch = buttonMatch;
            }

            // Check for {button} with action (resume|saves|settings)
            let buttonActionMatch = result.match(/\\{button "(.*?)" (resume|saves|settings)\\}/);
            if (buttonActionMatch && (firstCommandPos === -1 || result.indexOf(buttonActionMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(buttonActionMatch[0]);
              firstCommandType = 'button-action';
              firstCommandMatch = buttonActionMatch;
            }

            // Check for {radio}
            let radioMatch = result.match(/\\{radio \\$(\\w+) "(.*?)" "(.*?)"( default)?\\}/);
            if (radioMatch && (firstCommandPos === -1 || result.indexOf(radioMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(radioMatch[0]);
              firstCommandType = 'radio';
              firstCommandMatch = radioMatch;
            }

            // Check for {baritem}
            let baritemMatch = result.match(/\\{baritem "(.*?)" (back|saves|settings|menu|-> "(.*?)")\\}/);
            if (baritemMatch && (firstCommandPos === -1 || result.indexOf(baritemMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(baritemMatch[0]);
              firstCommandType = 'baritem';
              firstCommandMatch = baritemMatch;
            }

            // Check for {bar hide} / {bar show}
            let barCmdMatch = result.match(/\\{bar (hide|show)\\}/);
            if (barCmdMatch && (firstCommandPos === -1 || result.indexOf(barCmdMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(barCmdMatch[0]);
              firstCommandType = 'bar-cmd';
              firstCommandMatch = barCmdMatch;
            }

            // Check for {notify "text"} or {notify 2s "text"}
            let notifyMatch = result.match(/\\{notify (?:(\\d+(?:\\.\\d+)?s) )?"(.*?)"\\}/);
            if (notifyMatch && (firstCommandPos === -1 || result.indexOf(notifyMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(notifyMatch[0]);
              firstCommandType = 'notify';
              firstCommandMatch = notifyMatch;
            }

            // Check for {showmeter "name"} or {showmeter "name" value_expr}
            let showmeterMatch = result.match(/\\{showmeter "([^"]+)"(?:\\s+([^}]+))?\\}/);
            if (showmeterMatch && (firstCommandPos === -1 || result.indexOf(showmeterMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(showmeterMatch[0]);
              firstCommandType = 'showmeter';
              firstCommandMatch = showmeterMatch;
            }

            // Check for {updatemeter "name" value_expr}
            let updatemeterMatch = result.match(/\\{updatemeter "([^"]+)"\\s+([^}]+)\\}/);
            if (updatemeterMatch && (firstCommandPos === -1 || result.indexOf(updatemeterMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(updatemeterMatch[0]);
              firstCommandType = 'updatemeter';
              firstCommandMatch = updatemeterMatch;
            }

            // Check for {qte "name" Xs default "Passage"}
            let qteMatch = result.match(/\\{qte "([^"]+)"\\s+(\\d+(?:\\.\\d+)?)s\\s+default\\s+"([^"]+)"\\}/);
            if (qteMatch && (firstCommandPos === -1 || result.indexOf(qteMatch[0]) < firstCommandPos)) {
              firstCommandPos = result.indexOf(qteMatch[0]);
              firstCommandType = 'qte';
              firstCommandMatch = qteMatch;
            }

            // Process the first command we found
            if (firstCommandType === 'include') {
              let passageName = firstCommandMatch[1];
              let includedPassage = example.findPassageByName(passageName);
              let includedContent = '';
              if (includedPassage) {
                if (example._includeStack && example._includeStack.indexOf(passageName) !== -1) {
                  console.warn('Circular include detected: ' + passageName);
                } else {
                  if (example._includeStack) example._includeStack.push(passageName);
                  includedContent = example.parse(includedPassage.innerHTML);
                  if (example._includeStack) example._includeStack.pop();
                }
              }
              result = result.replace(firstCommandMatch[0], includedContent);
              changed = true;
            }
            else if (firstCommandType === 'random') {
              let prefix = firstCommandMatch[1];
              let varName = firstCommandMatch[2];
              let min = Number(firstCommandMatch[3]);
              let max = Number(firstCommandMatch[4]);
              let randomValue = example.random(min, max);
              example.setVar(prefix, varName, randomValue);
              console.log('SET', prefix + varName, '=', randomValue);
              let _mr = firstCommandMatch[0];
              if (result.indexOf(_mr + '\\n\\n') !== -1) { result = result.replace(_mr + '\\n\\n', ''); }
              else if (result.indexOf(_mr + '\\n') !== -1) { result = result.replace(_mr + '\\n', ''); }
              else { result = result.replace(_mr, ''); }
              changed = true;
            }
            else if (firstCommandType === 'dice') {
              let prefix = firstCommandMatch[1];
              let varName = firstCommandMatch[2];
              let numDice = Number(firstCommandMatch[3]);
              let sides = Number(firstCommandMatch[4]);
              let total = 0;
              for (let d = 0; d < numDice; d++) total += example.random(1, sides);
              example.setVar(prefix, varName, total);
              console.log('SET', prefix + varName, '=', total, '(' + numDice + 'd' + sides + ')');
              let _md = firstCommandMatch[0];
              if (result.indexOf(_md + '\\n\\n') !== -1) { result = result.replace(_md + '\\n\\n', ''); }
              else if (result.indexOf(_md + '\\n') !== -1) { result = result.replace(_md + '\\n', ''); }
              else { result = result.replace(_md, ''); }
              changed = true;
            }
            else if (firstCommandType === 'set') {
              let prefix = firstCommandMatch[1];
              let varName = firstCommandMatch[2];
              let value = firstCommandMatch[3];
              let evalValue;
              
              try {
                if ((value.startsWith('"') && value.endsWith('"')) || 
                    (value.startsWith("'") && value.endsWith("'"))) {
                  evalValue = value.slice(1, -1);
                } 
                else if (value === 'true') {
                  evalValue = true;
                } else if (value === 'false') {
                  evalValue = false;
                }
                else if (/[+\\-*\\/()$]/.test(value)) {
                  let expression = value.replace(/\\$(\\w+)/g, function(m, v) {
                    let varValue = example.get(v);
                    return varValue !== undefined ? varValue : 0;
                  });
                  evalValue = eval(expression);
                }
                else if (!isNaN(value)) {
                  evalValue = Number(value);
                }
                else {
                  evalValue = value;
                }
              } catch(e) {
                evalValue = value;
              }
              
              example.setVar(prefix, varName, evalValue);
              console.log('SET', prefix + varName, '=', evalValue);
              let _ms = firstCommandMatch[0];
              if (result.indexOf(_ms + '\\n\\n') !== -1) { result = result.replace(_ms + '\\n\\n', ''); }
              else if (result.indexOf(_ms + '\\n') !== -1) { result = result.replace(_ms + '\\n', ''); }
              else { result = result.replace(_ms, ''); }
              changed = true;
            }
            else if (firstCommandType === 'unset') {
              let prefix = firstCommandMatch[1];
              let varName = firstCommandMatch[2];
              example.unsetVar(prefix, varName);
              let _mu = firstCommandMatch[0];
              if (result.indexOf(_mu + '\\n\\n') !== -1) { result = result.replace(_mu + '\\n\\n', ''); }
              else if (result.indexOf(_mu + '\\n') !== -1) { result = result.replace(_mu + '\\n', ''); }
              else { result = result.replace(_mu, ''); }
              changed = true;
            }
            else if (firstCommandType === 'if') {
              let condStr = firstCommandMatch[1];
              let content = firstCommandMatch[2];

              console.log('IF:', condStr);

              // Parse branches
              let branches = [];
              let currentBranch = {type: 'if', condStr: condStr, content: ''};
              let depth = 0;
              let i = 0;

              while (i < content.length) {
                let remaining = content.substr(i);

                if (remaining.startsWith('{if ')) {
                  depth++;
                  currentBranch.content += content[i];
                  i++;
                }
                else if (remaining.startsWith('{endif}')) {
                  if (depth > 0) {
                    depth--;
                    currentBranch.content += content.substr(i, 7);
                    i += 7;
                  } else {
                    break;
                  }
                }
                else if (remaining.startsWith('{elseif ') && depth === 0) {
                  branches.push(currentBranch);
                  let condEnd = content.indexOf('}', i);
                  let elseifCond = content.substring(i + 8, condEnd);
                  currentBranch = {type: 'elseif', condStr: elseifCond.trim(), content: ''};
                  i = condEnd + 1;
                }
                else if (remaining.startsWith('{else}') && depth === 0) {
                  branches.push(currentBranch);
                  currentBranch = {type: 'else', content: ''};
                  i += 6;
                }
                else {
                  currentBranch.content += content[i];
                  i++;
                }
              }

              branches.push(currentBranch);
              console.log('Branches:', branches.length);

              // Evaluate and pick winner
              let winningContent = '';
              for (let branch of branches) {
                if (branch.type === 'if' || branch.type === 'elseif') {
                  let conditionMet = example.evaluateCompoundCondition(branch.condStr);
                  console.log('  ', branch.type, branch.condStr, '=', conditionMet);
                  if (conditionMet) {
                    winningContent = branch.content;
                    console.log('  WINNER!');
                    break;
                  }
                } else if (branch.type === 'else') {
                  winningContent = branch.content;
                  console.log('  Using else');
                  break;
                }
              }

              result = result.replace(firstCommandMatch[0], winningContent.replace(/^\\n+/, ''));
              changed = true;
            }
            else if (firstCommandType === 'visited-if') {
              let passageName = firstCommandMatch[1];
              let operator = firstCommandMatch[2];
              let value = Number(firstCommandMatch[3]);
              let content = firstCommandMatch[4];
              
              console.log('IF VISITED:', passageName, '('+example.visited(passageName)+')', operator, value);
              
              // Parse branches similar to regular if statements
              let branches = [];
              let currentBranch = {type: 'if', content: '', passageName: passageName, operator: operator, value: value};
              let depth = 0;
              let i = 0;
              
              while (i < content.length) {
                let remaining = content.substr(i);
                
                if (remaining.startsWith('{if ')) {
                  depth++;
                  currentBranch.content += content[i];
                  i++;
                }
                else if (remaining.startsWith('{endif}')) {
                  if (depth > 0) {
                    depth--;
                    currentBranch.content += content.substr(i, 7);
                    i += 7;
                  } else {
                    break;
                  }
                }
                else if (remaining.startsWith('{elseif visited ') && depth === 0) {
                  branches.push(currentBranch);
                  // Extract: {elseif visited "PassageName" operator value}
                  let condEnd = content.indexOf('}', i);
                  let condStr = content.substring(i + 16, condEnd);
                  let condMatch = condStr.match(/"(.*?)" (is not|is|>=|<=|>|<) (\\d+)/);
                  if (condMatch) {
                    currentBranch = {
                      type: 'elseif', 
                      content: '', 
                      passageName: condMatch[1], 
                      operator: condMatch[2], 
                      value: Number(condMatch[3])
                    };
                  }
                  i = condEnd + 1;
                }
                else if (remaining.startsWith('{else}') && depth === 0) {
                  branches.push(currentBranch);
                  currentBranch = {type: 'else', content: ''};
                  i += 6;
                }
                else {
                  currentBranch.content += content[i];
                  i++;
                }
              }
              
              branches.push(currentBranch);
              console.log('Visited Branches:', branches.length);
              
              // Evaluate and pick winner
              let winningContent = '';
              for (let branch of branches) {
                if (branch.type === 'if' || branch.type === 'elseif') {
                  let visitCount = example.visited(branch.passageName);
                  let condition = false;
                  
                  switch(branch.operator) {
                    case 'is': condition = visitCount == branch.value; break;
                    case 'is not': condition = visitCount != branch.value; break;
                    case '>': condition = visitCount > branch.value; break;
                    case '<': condition = visitCount < branch.value; break;
                    case '>=': condition = visitCount >= branch.value; break;
                    case '<=': condition = visitCount <= branch.value; break;
                  }
                  
                  console.log('  ', branch.type, 'visited', branch.passageName, '('+visitCount+')', branch.operator, branch.value, '=', condition);
                  
                  if (condition) {
                    winningContent = branch.content;
                    console.log('  WINNER!');
                    break;
                  }
                } else if (branch.type === 'else') {
                  winningContent = branch.content;
                  console.log('  Using else');
                  break;
                }
              }
              

              result = result.replace(firstCommandMatch[0], winningContent.replace(/^\\n+/, ''));
              changed = true;
            }

             else if (firstCommandType === 'textbox') {
              let varName = firstCommandMatch[1];
              let defaultValue = firstCommandMatch[2];

              // Get current value or use default
              let currentValue = example.get(varName) || defaultValue;

              // Create unique ID for this textbox
              let textboxId = 'textbox_' + varName + '_' + Math.random().toString(36).substr(2, 9);

              // Create the textbox HTML (escaped properly)
              let textboxHTML = '<input type="text" class="story-textbox" id="' + textboxId + '" value="' + currentValue + '" data-variable="' + varName + '">';

              result = result.replace(firstCommandMatch[0], textboxHTML);
              changed = true;
            }
            else if (firstCommandType === 'button-set') {
              let label = firstCommandMatch[1];
              let setsString = firstCommandMatch[2];
              let passageName = firstCommandMatch[3];

              // Parse each "set $var to value" or "set _var to value" clause
              let sets = [];
              let setRe = / set ([\\$_])(\\w+) to ((?:(?! set [\\$_]| ->).)+)/g;
              let setM;
              while ((setM = setRe.exec(setsString)) !== null) {
                sets.push({ v: setM[1] + setM[2], e: setM[3].trim() });
              }

              let safeSets = JSON.stringify(sets).replace(/"/g, '&quot;');
              let buttonHTML = '<button class="story-button" data-sets="' + safeSets + '" data-passage="' + passageName + '">' + label + '</button>';
              result = result.replace(firstCommandMatch[0], buttonHTML);
              changed = true;
            }
            else if (firstCommandType === 'button') {
              let label = firstCommandMatch[1];
              let passageName = firstCommandMatch[2];
              let buttonHTML = '<button class="story-button" data-passage="' + passageName + '">' + label + '</button>';
              result = result.replace(firstCommandMatch[0], buttonHTML);
              changed = true;
            }
            else if (firstCommandType === 'button-action') {
              let label = firstCommandMatch[1];
              let action = firstCommandMatch[2];
              let buttonHTML = '<button class="story-button" data-action="' + action + '">' + label + '</button>';
              result = result.replace(firstCommandMatch[0], buttonHTML);
              changed = true;
            }
            else if (firstCommandType === 'radio') {
              let varName = firstCommandMatch[1];
              let value = firstCommandMatch[2];
              let label = firstCommandMatch[3];
              let isDefault = !!firstCommandMatch[4];

              // If this is the default and the variable is not yet set, initialize it
              if (isDefault && example.get(varName) === undefined) {
                example.set(varName, value);
              }

              // Check if this option should be pre-selected
              let isChecked = (example.get(varName) === value);

              let radioHTML = '<label class="story-radio-label"><input type="radio" class="story-radio" name="' + varName + '" value="' + value + '" data-variable="' + varName + '"' + (isChecked ? ' checked' : '') + '> ' + label + '</label>';
              result = result.replace(firstCommandMatch[0], radioHTML);
              changed = true;
            }
            else if (firstCommandType === 'baritem') {
              let label = firstCommandMatch[1];
              let action = firstCommandMatch[2];
              let baraction, datatarget = '';
              if (action.startsWith('-> "')) {
                baraction = 'passage';
                datatarget = firstCommandMatch[3];
              } else {
                baraction = action;
              }
              let itemHTML = '<button class="ui-bar-item" data-baraction="' + baraction + '" data-target="' + datatarget + '">' + label + '</button>';
              result = result.replace(firstCommandMatch[0], itemHTML);
              changed = true;
            }
            else if (firstCommandType === 'bar-cmd') {
              let cmd = firstCommandMatch[1];
              let spanHTML = '<span class="bar-cmd" data-uibar="' + cmd + '" style="display:none"></span>';
              result = result.replace(firstCommandMatch[0], spanHTML);
              changed = true;
            }
            else if (firstCommandType === 'notify') {
              let durationStr = firstCommandMatch[1];
              let text = firstCommandMatch[2];
              let duration = durationStr ? parseFloat(durationStr) * 1000 : 3000;
              window.NotifySystem.show(text, duration);
              let _mn = firstCommandMatch[0];
              if (result.indexOf(_mn + '\\n\\n') !== -1) { result = result.replace(_mn + '\\n\\n', ''); }
              else if (result.indexOf(_mn + '\\n') !== -1) { result = result.replace(_mn + '\\n', ''); }
              else { result = result.replace(_mn, ''); }
              changed = true;
            }
            else if (firstCommandType === 'showmeter') {
              let meterName = firstCommandMatch[1];
              let valueExpr = firstCommandMatch[2];
              let meterHTML = window.MeterSystem.render(meterName, valueExpr);
              result = result.replace(firstCommandMatch[0], meterHTML);
              changed = true;
            }
            else if (firstCommandType === 'updatemeter') {
              let meterName = firstCommandMatch[1];
              let valueExpr = firstCommandMatch[2].trim();
              let updateHTML = '<span class="story-meter-update" data-meter="' + meterName + '" data-expr="' + valueExpr.replace(/"/g, '&quot;') + '" style="display:none"></span>';
              result = result.replace(firstCommandMatch[0], updateHTML);
              changed = true;
            }
            else if (firstCommandType === 'qte') {
              let meterName = firstCommandMatch[1];
              let durationSec = firstCommandMatch[2];
              let defaultPassage = firstCommandMatch[3];
              let qteHTML = '<span class="story-qte" data-meter="' + meterName + '" data-duration="' + (parseFloat(durationSec) * 1000) + '" data-default="' + defaultPassage + '" style="display:none"></span>';
              result = result.replace(firstCommandMatch[0], qteHTML);
              changed = true;
            }
          }
          //while loop closes here


          // Display commands
          result = result.replace(/\\{visited "(.*?)"\\}/g, function(match, passageName) {
            return example.visited(passageName);
          });

          result = result.replace(/\\{\\$(\\w+)\\}/g, function(match, varName) {
            let value = example.get(varName);
            return value !== undefined ? value : '';
          });

          result = result.replace(/\\{_(\\w+)\\}/g, function(match, varName) {
            return example.getTemp(varName);
          });

          result = result.replace(/\\{cap \\$(\\w+)\\}/g, function(match, varName) {
            let v = String(example.get(varName) || '');
            return v.charAt(0).toUpperCase() + v.slice(1);
          });

          result = result.replace(/\\{cap _(\\w+)\\}/g, function(match, varName) {
            let v = String(example.getTemp(varName) || '');
            return v.charAt(0).toUpperCase() + v.slice(1);
          });

          // Formatting
          result = result.replace(/__(.*?)__/g, function (match, target) {
            return \`<em>\${target}</em>\`;
          });

          result = result.replace(/\\*\\*(.*?)\\*\\*/g, function (match, target) {
            return \`<strong>\${target}</strong>\`;
          });

          // Links
          result = result.replace(/\\[\\[(.*?)\\]\\]/g, function (match, content) {
            var display = content;
            var target = content;
            var setter = null;

            var rightArrIndex = content.indexOf('->');
            var leftArrIndex = content.indexOf('<-');

            if (rightArrIndex !== -1) {
              display = content.substr(0, rightArrIndex);
              target = content.substr(rightArrIndex + 2);
            } else if (leftArrIndex !== -1) {
              display = content.substr(leftArrIndex + 2);
              target = content.substr(0, leftArrIndex);
            } else {
              var barIndex = content.indexOf('|');
              if (barIndex !== -1) {
                display = content.substr(0, barIndex);
                target = content.substr(barIndex + 1);
              }
            }

            // Setter in display half: [[Text|setter->Passage]] — Twine-editor-safe, correct passage arrows
            var displayPipeIndex = display.indexOf('|');
            if (displayPipeIndex !== -1) {
              setter = display.substr(displayPipeIndex + 1).trim();
              display = display.substr(0, displayPipeIndex).trim();
            }

            // Setter in target half: [[Text->Passage|setter]] — runtime fallback (creates phantom passages in Twine editor)
            if (!setter) {
              var pipeIndex = target.indexOf('|');
              if (pipeIndex !== -1) {
                setter = target.substr(pipeIndex + 1).trim();
                target = target.substr(0, pipeIndex).trim();
              }
            }

            if (setter) {
              var sets = [];
              var setRe = /([\\$_])(\\w+) to ((?:(?![\\$_]\\w+ to ).)+)/g;
              var setM;
              while ((setM = setRe.exec(setter)) !== null) {
                sets.push({ v: setM[1] + setM[2], e: setM[3].trim() });
              }
              var safeSets = JSON.stringify(sets).replace(/"/g, '&quot;');
              return '<a href="javascript:void(0)" data-passage="' + target + '" data-sets="' + safeSets + '">' + display + '</a>';
            }

            return '<a href="javascript:void(0)" data-passage="' + target + '">' + display + '</a>';
          });

          // {link "Text" -> PassageName | $var to value}  (setter link — Twine-editor-safe alternative to [[...->...|setter]])
          result = result.replace(/\\{link "(.*?)" -> (.*?)(?:\\|(.*?))?\\}/g, function(match, display, passageName, setter) {
            passageName = passageName.trim();
            setter = setter ? setter.trim() : null;
            if (setter) {
              var sets = [];
              var setRe = /([\\$_])(\\w+) to ((?:(?![\\$_]\\w+ to ).)+)/g;
              var setM;
              while ((setM = setRe.exec(setter)) !== null) {
                sets.push({ v: setM[1] + setM[2], e: setM[3].trim() });
              }
              var safeSets = JSON.stringify(sets).replace(/"/g, '&quot;');
              return '<a href="javascript:void(0)" data-passage="' + passageName + '" data-sets="' + safeSets + '">' + display + '</a>';
            }
            return '<a href="javascript:void(0)" data-passage="' + passageName + '">' + display + '</a>';
          });

          // {nobr}...{/nobr} — strips all newlines from enclosed content
          result = result.replace(/\\{nobr\\}([\\s\\S]*?)\\{\\/nobr\\}/g, function(m, c) {
            return c.replace(/\\n/g, '');
          });

          // Paragraph detection: blank line = <p> at top level; inside HTML block = <br><br>
          let _oRe = /<(h[1-6]|div|ul|ol|li|table|tr|td|th|blockquote|pre|details|summary|figure|section|article|nav|header|footer|style|svg)([\\s>\\/])/gi;
          let _cRe = /<\\/(h[1-6]|div|ul|ol|li|table|tr|td|th|blockquote|pre|details|summary|figure|section|article|nav|header|footer|style|svg)>/gi;
          let _bOpen = /^\\s*<\\/?(h[1-6]|div|ul|ol|li|table|tr|td|th|blockquote|pre|details|summary|figure|section|article|nav|header|footer|p|hr|style|svg)([\\s>\\/]|$)/i;
          let _rawSegs = result.split(/\\n\\n+/);
          let _hDepth = 0, _merged = [], _cur = null;
          for (let _i = 0; _i < _rawSegs.length; _i++) {
            let _s = _rawSegs[_i];
            let _opens = (_s.match(_oRe) || []).length;
            let _closes = (_s.match(_cRe) || []).length;
            if (_hDepth > 0) { _cur = _cur + '<br><br>' + _s; }
            else { if (_cur !== null) _merged.push(_cur); _cur = _s; }
            _hDepth = Math.max(0, _hDepth + _opens - _closes);
          }
          if (_cur !== null) _merged.push(_cur);
          result = _merged.map(function(_b) {
            if (_b.trim() === '') return '';
            if (_bOpen.test(_b)) return _b;
            return '<p>' + _b.replace(/\\n/g, '<br>') + '</p>';
          }).filter(function(_b) { return _b !== ''; }).join('');

          console.log('=== PARSE END ===');
          return result;
        }

        window.example.findPassageByPid = function findPassageByPid(pid) {
          return document.querySelector(\`[pid="\${pid}"]\`);
        }

        window.example.findPassageByName = function findPassageByName(name) {
          return document.querySelector(\`[name="\${name}"]\`);
        }

        window.example.showPassage = function showPassage(passagedata) {
          if (window.example._qteTimer) {
            clearTimeout(window.example._qteTimer);
            window.example._qteTimer = null;
          }

          let passage = document.querySelector('tw-passage');
          if(passage === null) {
            passage = document.createElement('tw-passage');
          }

          let passageName = passagedata.attributes['name'].value;
          if (!example._goingBack && !example._skipHistory && example.currentPassage) {
            let currentEl = example.findPassageByName(example.currentPassage);
            let currentTags = currentEl ? (currentEl.attributes['tags'].value || '').split(' ').filter(function(t) { return t; }) : [];
            if (currentTags.indexOf('uibar') === -1 && example.currentPassage !== example.startPassage) {
              example.history.push(example.currentPassage);
            }
          }
          example._skipHistory = false;
          let wasGoingBack = example._goingBack;
          example._goingBack = false;
          if (example.currentPassage !== passageName) {
            example.tempVariables[passageName] = {};
          }
          example.currentPassage = passageName;
          if (window.UIBar && window.UIBar._dots[passageName]) {
            window.UIBar._dots[passageName] = false;
          }
          if (!wasGoingBack && !example._skipTrackVisit) {
            example.trackVisit(passageName);
          }
          example._skipTrackVisit = false;

          let storydata = document.querySelector('tw-storydata');
          let startPid = storydata.attributes['startnode'].value;
          let isStartPassage = passagedata.attributes['pid'].value === startPid;
          if (!isStartPassage) {
            if (example.config.autosave === 'tagged') {
              let tags = (passagedata.attributes['tags'].value || '').split(' ').filter(function(t) { return t; });
              if (tags.indexOf('autosave') !== -1 || tags.indexOf('bookmark') !== -1) {
                window.SaveSystem.autosave();
              }
            } else {
              window.SaveSystem.autosave();
            }
          }

          let chapterEl = document.getElementById('ui-bar-chapter');
          if (chapterEl) chapterEl.textContent = example.variables.chapter || '';

          let passageContents = passagedata.innerHTML;
          example._includeStack = [passageName];
          passageContents = example.parse(passageContents);
          example._includeStack = null;
          passage.innerHTML = passageContents;

          // Execute {bar hide} / {bar show} commands
          let uibarCmd = passage.querySelector('.bar-cmd[data-uibar]');
          if (uibarCmd) {
            let cmd = uibarCmd.getAttribute('data-uibar');
            if (cmd === 'hide') window.UIBar.hide();
            else if (cmd === 'show') window.UIBar.show();
          }

          // Add event listeners for textboxes
          let textboxes = passage.querySelectorAll('.story-textbox');
          for(let textbox of textboxes) {
            // Update variable on input
            textbox.addEventListener('input', function() {
              let varName = this.getAttribute('data-variable');
              example.set(varName, this.value);
              console.log('TEXTBOX SET', varName, '=', this.value);
            });
          }

          let links = passage.querySelectorAll('a[data-passage]');
          for(let link of links) {
            link.addEventListener('click', function() {
              let setsJson = this.getAttribute('data-sets');
              if (setsJson) {
                let sets = JSON.parse(setsJson);
                for (let s of sets) { example.buttonAction(s.v, s.e); }
              }
              let passagename = this.attributes["data-passage"].value;
              let passagedata = example.findPassageByName(passagename);
              if (!passagedata) { console.error('[example] passage not found: "' + passagename + '"'); return; }
              example.showPassage(passagedata);
            });
          }

          let backLinks = passage.querySelectorAll('a[data-action="back"]');
          for(let link of backLinks) {
            link.addEventListener('click', function() {
              example.goBack();
            });
          }

          let buttons = passage.querySelectorAll('button.story-button[data-passage]');
          for(let button of buttons) {
            button.addEventListener('click', function() {
              let setsJson = this.getAttribute('data-sets');
              let passageName = this.getAttribute('data-passage');
              if (setsJson) {
                let sets = JSON.parse(setsJson);
                for (let s of sets) {
                  example.buttonAction(s.v, s.e);
                }
              }
              example.showPassage(example.findPassageByName(passageName));
            });
          }

          let actionButtons = passage.querySelectorAll('button.story-button[data-action]');
          for (let btn of actionButtons) {
            btn.addEventListener('click', function() {
              let act = this.getAttribute('data-action');
              if (act === 'resume') window.SaveSystem.loadAutosave();
              else if (act === 'saves') window.UIBar.showSaves();
              else if (act === 'settings') window.UIBar.showSettings();
            });
          }

          let radios = passage.querySelectorAll('input.story-radio');
          for(let radio of radios) {
            radio.addEventListener('change', function() {
              if (this.checked) {
                let varName = this.getAttribute('data-variable');
                example.set(varName, this.value);
                console.log('RADIO SET', varName, '=', this.value);
              }
            });
          }

          

          let passagesContainer = document.querySelector('#passages');
          if(passagesContainer) {
            passagesContainer.innerHTML = '';
            passagesContainer.appendChild(passage);
          } else {
            document.body.appendChild(passage);
          }
          window.scrollTo({ top: 0, behavior: 'instant' });

          // Process {updatemeter} deferred updates
          let meterUpdates = passage.querySelectorAll('.story-meter-update');
          for (let el of meterUpdates) {
            window.MeterSystem.update(el.getAttribute('data-meter'), el.getAttribute('data-expr'));
          }

          // Process {qte} elements
          let qteEls = passage.querySelectorAll('.story-qte');
          for (let el of qteEls) {
            let meterName = el.getAttribute('data-meter');
            let duration = Number(el.getAttribute('data-duration'));
            let defaultPassage = el.getAttribute('data-default');

            // Cancel any running QTE from a previous passage
            if (window.example._qteTimer) clearTimeout(window.example._qteTimer);

            let meterEl = document.getElementById('meter-' + meterName);

            // QTE disabled: hide meter, skip timer — passage stays open
            if (!window.example._qteEnabled) {
              if (meterEl) meterEl.style.display = 'none';
              continue;
            }

            // Animate meter to full over the duration
            if (meterEl) {
              let fill = meterEl.querySelector('.meter-fill');
              if (fill) fill.style.transition = 'width ' + duration + 'ms linear';
              setTimeout(function() {
                window.MeterSystem.update(meterName, 1);
              }, 20);
            }

            // Default navigation if player doesn't choose
            window.example._qteTimer = setTimeout(function() {
              window.example._qteTimer = null;
              let pd = example.findPassageByName(defaultPassage);
              if (pd) example.showPassage(pd);
            }, duration);
          }

          window.UIBar.refresh();
        }

        window.example.setupInterface = function setupInterface() {
          let interfacePassage = example.findPassageByName('StoryInterface');
          if(interfacePassage !== null) {
            let interfaceHTML = interfacePassage.innerHTML;
            interfaceHTML = example.parse(interfaceHTML);
            let tempDiv = document.createElement('div');
            tempDiv.innerHTML = interfaceHTML;
            while(tempDiv.firstChild) {
              document.body.appendChild(tempDiv.firstChild);
            }
          }
        }

        // UIBAR SYSTEM
        window.UIBar = {
          _dots: {},
          setDot: function(passageName, val) {
            this._dots[passageName] = !!val;
            this.refresh();
          },
          refresh: function() {
            let barPassage = example.findPassageByName('StoryBar');
            let itemsHTML;
            if (barPassage) {
              itemsHTML = example.parse(barPassage.innerHTML).replace(/<\\/?p>/gi, '');
            } else {
              itemsHTML =
                '<button class="ui-bar-item" data-baraction="back" data-target="">Go Back</button>' +
                '<button class="ui-bar-item" data-baraction="saves" data-target="">Saves</button>' +
                '<button class="ui-bar-item" data-baraction="settings" data-target="">Settings</button>' +
                '<button class="ui-bar-item" data-baraction="menu" data-target="">Menu</button>';
            }
            document.getElementById('ui-bar-items').innerHTML = itemsHTML;
            let dots = this._dots;
            document.querySelectorAll('#ui-bar-items .ui-bar-item[data-target]').forEach(function(btn) {
              if (dots[btn.getAttribute('data-target')]) btn.classList.add('has-dot');
            });
          },

          setup: function() {
            this.refresh();

            document.getElementById('ui-bar-items').addEventListener('click', function(e) {
              let btn = e.target.closest('.ui-bar-item[data-baraction]');
              if (btn) UIBar.handleAction(btn.getAttribute('data-baraction'), btn.getAttribute('data-target'));
            });

            document.getElementById('ui-bar-header').addEventListener('click', function() {
              UIBar.toggle();
            });
          },

          handleAction: function(action, target) {
            UIBar.toggle();
            if (action === 'back') {
              example.goBack();
            } else if (action === 'saves') {
              UIBar.showSaves();
            } else if (action === 'settings') {
              UIBar.showSettings();
            } else if (action === 'menu') {
              example.visits = {};
              example.variables = {};
              example.history = [];
              example.tempVariables = {};
              let storydata = document.querySelector('tw-storydata');
              let startnode = storydata.attributes['startnode'].value;
              example.showPassage(example.findPassageByPid(startnode));
            } else if (action === 'passage') {
              example.showPassage(example.findPassageByName(target));
            }
          },

          toggle: function() {
            document.getElementById('ui-bar').classList.toggle('active');
          },

          showSaves: function() {
            window.SaveSystem.refreshSlots();
            document.getElementById('save-modal').classList.add('active');
          },

          closeSaves: function() {
            document.getElementById('save-modal').classList.remove('active');
          },

          showSettings: function() {
            window.SettingsSystem.refreshUI();
            document.getElementById('settings-modal').classList.add('active');
          },

          closeSettings: function() {
            document.getElementById('settings-modal').classList.remove('active');
          },

          hide: function() { document.getElementById('ui-bar').classList.add('bar-hidden'); },
          show: function() { document.getElementById('ui-bar').classList.remove('bar-hidden'); }
        };

        // Close modals when clicking outside
        document.getElementById('save-modal').addEventListener('click', function(e) {
          if (e.target === this) window.UIBar.closeSaves();
        });
        document.getElementById('settings-modal').addEventListener('click', function(e) {
          if (e.target === this) window.UIBar.closeSettings();
        });

        // Close any open <details> popup when clicking outside it
        document.addEventListener('click', function(e) {
          document.querySelectorAll('details[open]').forEach(function(d) {
            if (!d.contains(e.target)) d.removeAttribute('open');
          });
        });
        // SETTINGS SYSTEM
        window.SettingsSystem = {
          FONTS: {
            'story-default': '',
            serif:    'Georgia, serif',
            sans:     'Arial, sans-serif',
            dyslexic: 'OpenDyslexicRegular, Arial, sans-serif'
          },
          SIZES: { small: '15px', normal: '18px', large: '22px' },

          SETTINGS_KEY: 'story_settings_' + (document.querySelector('tw-storydata') ? document.querySelector('tw-storydata').getAttribute('name').replace(/[^a-zA-Z0-9]/g, '_') : 'default'),

          load: function() {
            try { return JSON.parse(localStorage.getItem(this.SETTINGS_KEY)) || {}; } catch(e) { return {}; }
          },

          save: function(updates) {
            let s = Object.assign(this.load(), updates);
            localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(s));
            this.apply(s);
            this.refreshUI(s);
          },

          apply: function(s) {
            s = s || this.load();
            document.body.style.fontSize = this.SIZES[s.size] || this.SIZES.normal;
            let fontKey = s.font || 'story-default';
            let fontVal = this.FONTS[fontKey];
            document.body.style.fontFamily = (fontVal !== undefined) ? fontVal : '';
            document.body.classList.toggle('dark-mode', s.theme !== 'light');
            window.example._qteEnabled = (s.qte !== false);
          },

          refreshUI: function(s) {
            s = s || this.load();
            let sizeEl = document.getElementById('settings-size-select');
            if (sizeEl) sizeEl.value = s.size || 'normal';
            let fontEl = document.getElementById('settings-font-select');
            if (fontEl) fontEl.value = s.font || 'story-default';
            let themeEl = document.getElementById('settings-theme-toggle');
            if (themeEl) themeEl.checked = s.theme !== 'light';
            let fsEl = document.getElementById('settings-fullscreen-toggle');
            if (fsEl) fsEl.checked = !!document.fullscreenElement;
            let qteEl = document.getElementById('settings-qte-toggle');
            if (qteEl) qteEl.checked = (s.qte !== false);
          },

          setFontSize:   function(v) { this.save({ size: v }); },
          setFont:       function(v) { this.save({ font: v }); },
          setTheme:      function(v) { this.save({ theme: v }); },
          setFullscreen: function(on) {
            if (on) {
              document.documentElement.requestFullscreen().catch(function() {});
            } else {
              if (document.fullscreenElement) document.exitFullscreen();
            }
          },
          setQTE: function(on) { this.save({ qte: on }); }
        };

        document.addEventListener('fullscreenchange', function() {
          let fsEl = document.getElementById('settings-fullscreen-toggle');
          if (fsEl) fsEl.checked = !!document.fullscreenElement;
        });

        // NOTIFY SYSTEM
        window.NotifySystem = {
          _timer: null,
          _queue: [],
          _showing: false,
          show: function(text, duration) {
            duration = duration || 3000;
            this._queue.push({text: text, duration: duration});
            if (!this._showing) this._next();
          },
          _next: function() {
            if (this._queue.length === 0) { this._showing = false; return; }
            this._showing = true;
            let item = this._queue.shift();
            let toast = document.getElementById('notify-toast');
            toast.textContent = item.text;
            if (typeof window.NotifySystem.getClass === 'function') {
              let extra = window.NotifySystem.getClass(item.text);
              if (extra) toast.classList.add(extra);
            }
            toast.classList.add('visible');
            let self = this;
            this._timer = setTimeout(function() {
              toast.className = toast.className.replace(/\bnotify-\S+/g, '').trim();
              toast.classList.remove('visible');
              setTimeout(function() { self._next(); }, 400);
            }, item.duration);
          }
        };

        // METER SYSTEM
        window.MeterSystem = {
          _meters: {},
          _defaults: {
            full: '#2ECC40', empty: '#FF4136', back: '#333',
            width: '180px', height: '10px',
            animate: 400, easing: 'linear',
            label: '', labelColor: '#fff'
          },
          add: function(name, options, value) {
            let s = Object.assign({}, this._defaults, options || {});
            value = (value !== undefined) ? Math.min(1, Math.max(0, Number(value))) : 1;
            this._meters[name] = { settings: s, value: value };
            return this._meters[name];
          },
          get: function(name) { return this._meters[name] || null; },
          has: function(name) { return !!this._meters[name]; },
          del: function(name) { delete this._meters[name]; },
          _evalExpr: function(expr) {
            let substituted = expr.replace(/\$(\w+)/g, function(m, v) {
              let val = window.example.get(v);
              return val !== undefined ? val : 0;
            });
            try { return Math.min(1, Math.max(0, Number(eval(substituted)))); } catch(e) { return 0; }
          },
          render: function(name, valueExpr) {
            let meter = this.get(name);
            if (!meter) return '';
            if (valueExpr !== undefined) meter.value = this._evalExpr(String(valueExpr));
            let s = meter.settings;
            let label = s.label ? s.label.replace(/\$(\w+)/g, function(m, v) { return window.example.get(v) || ''; }) : '';
            return '<div class="meter-wrap" id="meter-' + name + '" data-meter="' + name + '">' +
              '<div class="meter-back" style="width:' + s.width + ';height:' + s.height + ';background:' + s.back + '">' +
              '<div class="meter-fill" style="width:' + (meter.value * 100) + '%;height:100%;background:' + s.full + ';transition:width ' + s.animate + 'ms ' + s.easing + '"></div>' +
              '</div>' +
              (label ? '<div class="meter-label" style="color:' + s.labelColor + '">' + label + '</div>' : '') +
              '</div>';
          },
          update: function(name, valueExpr) {
            let meter = this.get(name);
            if (!meter) return;
            meter.value = this._evalExpr(String(valueExpr));
            let el = document.getElementById('meter-' + name);
            if (!el) return;
            el.querySelector('.meter-fill').style.width = (meter.value * 100) + '%';
            let s = meter.settings;
            if (s.label) {
              let labelEl = el.querySelector('.meter-label');
              if (labelEl) labelEl.textContent = s.label.replace(/\$(\w+)/g, function(m, v) { return window.example.get(v) || ''; });
            }
          }
        };

        window.example._qteTimer = null;
        window.example._qteEnabled = true;

        // SAVE SYSTEM
        window.SaveSystem = {
          SAVE_PREFIX: 'twine_save_' + (document.querySelector('tw-storydata') ? document.querySelector('tw-storydata').getAttribute('name').replace(/[^a-zA-Z0-9]/g, '_') + '_' : ''),
          SLOT_COUNT: 8,
          AUTOSAVE_SLOT: 1,
          
          createSaveData: function() {
            return {
              variables: example.variables,
              visits: example.visits,
              history: example.history.slice(),
              currentPassage: example.currentPassage,
              timestamp: Date.now(),
              date: new Date().toLocaleString()
            };
          },
          
          autosave: function() {
            let saveData = this.createSaveData();
            localStorage.setItem(this.SAVE_PREFIX + this.AUTOSAVE_SLOT, JSON.stringify(saveData));
          },

          loadAutosave: function() {
            let newest = null;
            let newestSlot = null;
            for (let i = 1; i <= this.SLOT_COUNT; i++) {
              let str = localStorage.getItem(this.SAVE_PREFIX + i);
              if (!str) continue;
              try {
                let data = JSON.parse(str);
                if (!newest || data.timestamp > newest.timestamp) {
                  newest = data;
                  newestSlot = i;
                }
              } catch(e) {}
            }
            if (!newestSlot) { alert('No resume data found.'); return; }
            this.load(newestSlot);
          },

          hasAutosave: function() {
            for (let i = 1; i <= this.SLOT_COUNT; i++) {
              if (localStorage.getItem(this.SAVE_PREFIX + i)) return true;
            }
            return false;
          },

          save: function(slotNumber) {
            let saveData = this.createSaveData();
            localStorage.setItem(this.SAVE_PREFIX + slotNumber, JSON.stringify(saveData));
            console.log('Saved to slot', slotNumber);
            this.refreshSlots();
          },
          
          load: function(slotNumber) {
            let saveDataStr = localStorage.getItem(this.SAVE_PREFIX + slotNumber);
            if (!saveDataStr) {
              alert('No save found in this slot!');
              return;
            }
            
            try {
              let saveData = JSON.parse(saveDataStr);
              example.variables = saveData.variables || {};
              example.visits = saveData.visits || {};
              example.history = saveData.history || [];

              // Navigate to saved passage
              if (saveData.currentPassage) {
                let passageData = example.findPassageByName(saveData.currentPassage);
                if (passageData) {
                  window.UIBar.show();
                  example._skipTrackVisit = true;
                  example._skipHistory = true;
                  example.showPassage(passageData);
                }
              }
              
              console.log('Loaded from slot', slotNumber);
              window.UIBar.closeSaves();
            } catch(e) {
              alert('Error loading save: ' + e.message);
            }
          },
          
          deleteSave: function(slotNumber) {
            if (confirm('Delete this save?')) {
              localStorage.removeItem(this.SAVE_PREFIX + slotNumber);
              this.refreshSlots();
            }
          },
          
          deleteAll: function() {
            if (confirm('Delete ALL saves? This cannot be undone!')) {
              for (let i = 1; i <= this.SLOT_COUNT; i++) {
                localStorage.removeItem(this.SAVE_PREFIX + i);
              }
              this.refreshSlots();
            }
          },
          
          saveToFile: function() {
            let saveData = this.createSaveData();
            let blob = new Blob([JSON.stringify(saveData, null, 2)], { type: 'application/json' });
            let url = URL.createObjectURL(blob);
            let a = document.createElement('a');
            a.href = url;
            a.download = 'twine_save_' + Date.now() + '.json';
            a.click();
            URL.revokeObjectURL(url);
          },
          
          loadFromFile: function() {
            let input = document.getElementById('load-file-input');
            input.onchange = function(e) {
              let file = e.target.files[0];
              if (!file) return;
              
              let reader = new FileReader();
              reader.onload = function(e) {
                try {
                  let saveData = JSON.parse(e.target.result);
                  example.variables = saveData.variables || {};
                  example.visits = saveData.visits || {};
                  example.history = saveData.history || [];

                  if (saveData.currentPassage) {
                    let passageData = example.findPassageByName(saveData.currentPassage);
                    if (passageData) {
                      example._skipTrackVisit = true;
                      example._skipHistory = true;
                      example.showPassage(passageData);
                    }
                  }

                  window.UIBar.closeSaves();
                  alert('Save loaded successfully!');
                } catch(err) {
                  alert('Error loading file: ' + err.message);
                }
              };
              reader.readAsText(file);
            };
            input.click();
          },
          
          refreshSlots: function() {
            let container = document.getElementById('save-slots');
            container.innerHTML = '';

            // ── Autosave slot (slot 1) ──────────────────────────
            let autoStr = localStorage.getItem(this.SAVE_PREFIX + this.AUTOSAVE_SLOT);
            let autoSlot = document.createElement('div');
            if (autoStr) {
              try {
                let d = JSON.parse(autoStr);
                autoSlot.className = 'save-slot autosave';
                autoSlot.innerHTML = \`
                  <div class="save-info">
                    <div class="save-title">Autosave: \${d.currentPassage || 'Unknown'}</div>
                    <div class="save-details">\${d.date || 'No date'}</div>
                  </div>
                  <div class="save-actions">
                    <button class="btn btn-primary" onclick="window.SaveSystem.load(\${this.AUTOSAVE_SLOT})">Load</button>
                    <button class="btn btn-danger" onclick="window.SaveSystem.deleteSave(\${this.AUTOSAVE_SLOT})">Delete</button>
                  </div>
                \`;
              } catch(e) {
                autoSlot.className = 'save-slot autosave empty';
                autoSlot.innerHTML = '<div class="save-info"><div class="save-title">Autosave: Empty</div></div>';
              }
            } else {
              autoSlot.className = 'save-slot autosave empty';
              autoSlot.innerHTML = '<div class="save-info"><div class="save-title">Autosave: Empty</div></div>';
            }
            container.appendChild(autoSlot);

            // ── Manual save slots (slots 2–8) ───────────────────
            let divider = document.createElement('div');
            divider.className = 'save-slots-divider';
            divider.textContent = 'Manual Saves';
            container.appendChild(divider);

            for (let i = 2; i <= this.SLOT_COUNT; i++) {
              let saveDataStr = localStorage.getItem(this.SAVE_PREFIX + i);
              let slot = document.createElement('div');
              let displayNum = i - 1;

              if (saveDataStr) {
                try {
                  let saveData = JSON.parse(saveDataStr);
                  slot.className = 'save-slot';
                  slot.innerHTML = \`
                    <div class="save-info">
                      <div class="save-title">Slot \${displayNum}: \${saveData.currentPassage || 'Unknown'}</div>
                      <div class="save-details">\${saveData.date || 'No date'}</div>
                    </div>
                    <div class="save-actions">
                      <button class="btn btn-primary" onclick="window.SaveSystem.load(\${i})">Load</button>
                      <button class="btn btn-primary" onclick="window.SaveSystem.save(\${i})">Overwrite</button>
                      <button class="btn btn-danger" onclick="window.SaveSystem.deleteSave(\${i})">Delete</button>
                    </div>
                  \`;
                } catch(e) {
                  slot.className = 'save-slot empty';
                  slot.innerHTML = \`
                    <div class="save-info">
                      <div class="save-title">Slot \${displayNum}: Empty</div>
                    </div>
                    <div class="save-actions">
                      <button class="btn btn-primary" onclick="window.SaveSystem.save(\${i})">Save Here</button>
                    </div>
                  \`;
                }
              } else {
                slot.className = 'save-slot empty';
                slot.innerHTML = \`
                  <div class="save-info">
                    <div class="save-title">Slot \${displayNum}: Empty</div>
                  </div>
                  <div class="save-actions">
                    <button class="btn btn-primary" onclick="window.SaveSystem.save(\${i})">Save Here</button>
                  </div>
                \`;
              }

              container.appendChild(slot);
            }
          }
        };
        let storydata = document.querySelector('tw-storydata');
        let startnode = storydata.attributes['startnode'].value;
        let passagedata = window.example.findPassageByPid(startnode);
        window.example.startPassage = passagedata.attributes['name'].value;

        let stylesheet = storydata.querySelector('style');
        if(stylesheet !== null) {
          let newStyle = stylesheet.cloneNode(true);
          newStyle.setAttribute('type', 'text/css');
          document.head.appendChild(newStyle);
        }

        let userScript = document.getElementById('twine-user-script');
        if (userScript && userScript.textContent.trim()) {
          eval(userScript.textContent);
        }
        window.SettingsSystem.apply();
        example.setupInterface();
        window.UIBar.setup();
        example.showPassage(passagedata);

      }(window))
    </script>
  </body>
</html>`,
  "description": "An example story format"
});