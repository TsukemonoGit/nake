import { createSignal, onCleanup, onMount } from "solid-js";

import "./App.css";
import { defaultSettings, loadSettings, type Settings } from "@/utils/util";
import { storage } from "@wxt-dev/storage";
export default function App() {
  // 設定の初期値を読み込む
  const [settings, setSettings] = createSignal<Settings>(defaultSettings);

  onMount(async () => {
    const savedSettings = await loadSettings();
    if (savedSettings) {
      setSettings(savedSettings);
    }
  });

  // 設定を保存する関数
  const saveSettings = async (settings: Settings) => {
    await storage.setItem("local:appSettings", settings);
  };

  const handleCheckboxChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    //  console.log(target.checked);
    const newSettings = {
      ...settings(),
      showIconOnTextSelect: target.checked,
    };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  onCleanup(() => {
    // コンポーネントが破棄される前に実行するクリーンアップ処理
    saveSettings(settings());
  });

  // njumpリンク先変更用ハンドラ
  const handleNjumpBaseUrlChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    const newSettings = {
      ...settings(),
      njumpBaseUrl: target.value,
    };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  return (
    <div
      style={{
        padding: "12px",
        display: "flex",
        "flex-direction": "column",
        gap: "8px",
      }}
    >
      <label class="custom-checkbox-container">
        {browser.i18n.getMessage("contextMenu_name")}
        <input
          type="checkbox"
          checked={settings().showIconOnTextSelect}
          onChange={handleCheckboxChange}
        />
        <span class="checkmark"></span>
      </label>

      <label
        style={{ display: "flex", "flex-direction": "column", gap: "4px" }}
      >
        {browser.i18n.getMessage("settings_externalViewerUrl_label")}
        <input
          type="text"
          value={settings().njumpBaseUrl}
          onInput={handleNjumpBaseUrlChange}
          style={{ width: "100%", "max-width": "320px" }}
        />
        <span style={{ color: "#888", "font-size": "smaller" }}>
          {browser.i18n.getMessage("settings_externalViewerUrl_placeholder")}
        </span>
      </label>

      {/**他の設定項目 */}
    </div>
  );
}
