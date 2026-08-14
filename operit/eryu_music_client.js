/* METADATA
{
  "name": "eryu_music_client",
  "display_name": {
    "zh": "Eryu 网易云音乐",
    "en": "Eryu NetEase Music"
  },
  "description": {
    "zh": "eryu 本地播放器（http://127.0.0.1:9090）的 Operit 客户端：搜索网易云歌曲、获取播放地址/歌词、管理当前播放列表与多歌单、播放历史、歌曲记忆、每日推荐、统计、歌曲分析与一起听。认证使用 X-Auth-Token（取自 ERYU_TOKEN 环境变量或 .secret 文件）。",
    "en": "Operit client for the eryu local music player (http://127.0.0.1:9090): search NetEase songs, fetch stream URL/lyrics, manage current playlist & multi-playlists, history, song memory, daily picks, stats, analysis and listen-together. Auth via X-Auth-Token (from ERYU_TOKEN env or .secret file)."
  },
  "category": "Media",
  "env": [
    {
      "name": "ERYU_BASE_URL",
      "description": { "zh": "eryu 服务地址", "en": "eryu service base URL" },
      "required": false,
      "defaultValue": "http://127.0.0.1:9090"
    },
    {
      "name": "ERYU_TOKEN",
      "description": { "zh": "eryu 认证令牌（.secret 内容，64 位 hex）", "en": "eryu auth token (.secret content, 64-char hex)" },
      "required": false
    }
  ],
  "enabledByDefault": true,
  "tools": [
    {
      "name": "eryu_search",
      "description": { "zh": "搜索网易云歌曲（GET /music/search）。", "en": "Search NetEase songs (GET /music/search)." },
      "parameters": [
        { "name": "q", "description": { "zh": "搜索关键词", "en": "Search keyword" }, "type": "string", "required": true },
        { "name": "limit", "description": { "zh": "返回数量（默认 6）", "en": "Result count (default 6)" }, "type": "number", "required": false }
      ]
    },
    {
      "name": "eryu_get_url",
      "description": { "zh": "获取歌曲播放地址并缓存（GET /music/url），返回 /music/file/{id}.mp3。", "en": "Resolve & cache song stream URL (GET /music/url), returns /music/file/{id}.mp3." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_get_stream",
      "description": { "zh": "流式播放地址解析（GET /music/stream），同上但走流式通道。", "en": "Stream URL resolution (GET /music/stream)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_get_lyric",
      "description": { "zh": "获取歌词（GET /music/lyric）。", "en": "Fetch lyrics (GET /music/lyric)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_get_playlist",
      "description": { "zh": "获取当前播放列表（GET /music/playlist）。", "en": "Get current playing queue (GET /music/playlist)." },
      "parameters": []
    },
    {
      "name": "eryu_get_playlists",
      "description": { "zh": "获取全部歌单列表（GET /music/playlists）。", "en": "List all playlists (GET /music/playlists)." },
      "parameters": []
    },
    {
      "name": "eryu_get_playlist_songs",
      "description": { "zh": "获取指定歌单的歌曲（GET /music/playlists/songs?id=）。", "en": "Get songs of a playlist (GET /music/playlists/songs?id=)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌单 ID", "en": "Playlist ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_get_recent",
      "description": { "zh": "获取播放历史（GET /music/recent）。", "en": "Get play history (GET /music/recent)." },
      "parameters": []
    },
    {
      "name": "eryu_get_profile",
      "description": { "zh": "获取用户资料（GET /music/profile）。", "en": "Get user profile (GET /music/profile)." },
      "parameters": []
    },
    {
      "name": "eryu_get_daily",
      "description": { "zh": "获取每日推荐（GET /music/daily）。", "en": "Get daily recommendations (GET /music/daily)." },
      "parameters": []
    },
    {
      "name": "eryu_get_memory",
      "description": { "zh": "获取歌曲记忆库（GET /music/memory）。", "en": "Get song memory library (GET /music/memory)." },
      "parameters": []
    },
    {
      "name": "eryu_get_stats",
      "description": { "zh": "获取收听统计（GET /music/stats）。", "en": "Get listening stats (GET /music/stats)." },
      "parameters": []
    },
    {
      "name": "eryu_get_analyze_status",
      "description": { "zh": "查询歌曲预分析状态（GET /music/analyze/status?id=）。", "en": "Query song pre-analysis status (GET /music/analyze/status?id=)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_playlist_add",
      "description": { "zh": "把歌曲加入当前播放列表（POST /music/playlist/add）。", "en": "Add a song to the current queue (POST /music/playlist/add)." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false },
        { "name": "cover", "description": { "zh": "封面 URL（可选）", "en": "Cover URL (optional)" }, "type": "string", "required": false },
        { "name": "by", "description": { "zh": "添加来源标识（默认 unknown）", "en": "Added-by label (default unknown)" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_playlist_remove",
      "description": { "zh": "从当前播放列表移除歌曲（POST /music/playlist/remove）。", "en": "Remove a song from the current queue (POST /music/playlist/remove)." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_playlists_create",
      "description": { "zh": "创建歌单（POST /music/playlists/create）。", "en": "Create a playlist (POST /music/playlists/create)." },
      "parameters": [
        { "name": "name", "description": { "zh": "歌单名称", "en": "Playlist name" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_playlists_rename",
      "description": { "zh": "重命名歌单（POST /music/playlists/rename）。", "en": "Rename a playlist (POST /music/playlists/rename)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌单 ID", "en": "Playlist ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "新名称", "en": "New name" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_playlists_delete",
      "description": { "zh": "删除歌单（POST /music/playlists/delete）。", "en": "Delete a playlist (POST /music/playlists/delete)." },
      "parameters": [
        { "name": "id", "description": { "zh": "歌单 ID", "en": "Playlist ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_playlists_add_song",
      "description": { "zh": "向指定歌单添加歌曲（POST /music/playlists/add-song）。", "en": "Add a song to a specific playlist (POST /music/playlists/add-song)." },
      "parameters": [
        { "name": "playlistId", "description": { "zh": "歌单 ID", "en": "Playlist ID" }, "type": "string", "required": true },
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false },
        { "name": "cover", "description": { "zh": "封面 URL（可选）", "en": "Cover URL (optional)" }, "type": "string", "required": false },
        { "name": "by", "description": { "zh": "添加来源标识", "en": "Added-by label" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_playlists_remove_song",
      "description": { "zh": "从指定歌单移除歌曲（POST /music/playlists/remove-song）。", "en": "Remove a song from a playlist (POST /music/playlists/remove-song)." },
      "parameters": [
        { "name": "playlistId", "description": { "zh": "歌单 ID", "en": "Playlist ID" }, "type": "string", "required": true },
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true }
      ]
    },
    {
      "name": "eryu_recent_add",
      "description": { "zh": "写入播放历史（POST /music/recent/add）。", "en": "Append play history (POST /music/recent/add)." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false },
        { "name": "cover", "description": { "zh": "封面 URL（可选）", "en": "Cover URL (optional)" }, "type": "string", "required": false },
        { "name": "by", "description": { "zh": "来源标识", "en": "Source label" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_memory_save",
      "description": { "zh": "保存/更新歌曲记忆（POST /music/memory），action 默认 listen。", "en": "Save/update song memory (POST /music/memory), action defaults to listen." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "action", "description": { "zh": "动作：listen 等（默认 listen）", "en": "Action: listen etc. (default listen)" }, "type": "string", "required": false },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false },
        { "name": "notes", "description": { "zh": "备注（可选）", "en": "Notes (optional)" }, "type": "string", "required": false },
        { "name": "feeling", "description": { "zh": "感受（可选）", "en": "Feeling (optional)" }, "type": "string", "required": false },
        { "name": "favoriteLines", "description": { "zh": "最喜欢的歌词（可选）", "en": "Favorite lyrics lines (optional)" }, "type": "string", "required": false },
        { "name": "tags", "description": { "zh": "标签（可选）", "en": "Tags (optional)" }, "type": "string", "required": false },
        { "name": "bpm", "description": { "zh": "BPM（可选）", "en": "BPM (optional)" }, "type": "number", "required": false },
        { "name": "duration", "description": { "zh": "时长秒（可选）", "en": "Duration seconds (optional)" }, "type": "number", "required": false },
        { "name": "by", "description": { "zh": "来源标识（默认 user）", "en": "Source label (default user)" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_analyze",
      "description": { "zh": "触发歌曲后台分析（POST /music/analyze），需先有缓存音频。", "en": "Trigger background song analysis (POST /music/analyze)." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_listen_together",
      "description": { "zh": "一起听上报（POST /music/listen-together）。", "en": "Listen-together report (POST /music/listen-together)." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "name", "description": { "zh": "歌曲名（可选）", "en": "Song name (optional)" }, "type": "string", "required": false },
        { "name": "artist", "description": { "zh": "歌手（可选）", "en": "Artist (optional)" }, "type": "string", "required": false },
        { "name": "roam", "description": { "zh": "是否漫游（默认 false）", "en": "Roam flag (default false)" }, "type": "boolean", "required": false }
      ]
    },
    {
      "name": "eryu_listen_complete",
      "description": { "zh": "听歌完成上报（POST /music/listen-complete），source=together 时计数。", "en": "Listen-complete report (POST /music/listen-complete), counted when source=together." },
      "parameters": [
        { "name": "songId", "description": { "zh": "歌曲 ID", "en": "Song ID" }, "type": "string", "required": true },
        { "name": "source", "description": { "zh": "来源（默认空，together 才计数）", "en": "Source (empty default; together counts)" }, "type": "string", "required": false }
      ]
    },
    {
      "name": "eryu_request",
      "description": { "zh": "通用 eryu API 请求（兜底，可访问任意 /music/* 端点，如 profile POST、remote 等）。", "en": "Generic eryu API request (fallback for any /music/* endpoint, e.g. profile POST, remote)." },
      "parameters": [
        { "name": "method", "description": { "zh": "HTTP 方法：GET 或 POST", "en": "HTTP method: GET or POST" }, "type": "string", "required": true },
        { "name": "path", "description": { "zh": "路径，如 /music/profile（必须以 /music 开头）", "en": "Path, e.g. /music/profile (must start with /music)" }, "type": "string", "required": true },
        { "name": "params", "description": { "zh": "查询参数对象（可选）", "en": "Query params object (optional)" }, "type": "object", "required": false },
        { "name": "body", "description": { "zh": "POST 请求体对象（可选）", "en": "POST body object (optional)" }, "type": "object", "required": false }
      ]
    }
  ]
}
*/
(function () {
  "use strict";

  // ---------- helpers (mirror github.js runtime patterns) ----------
  function getBaseUrl() {
    const fromEnv = (typeof getEnv === "function" ? getEnv("ERYU_BASE_URL") : void 0) || "";
    const v = fromEnv && String(fromEnv).trim();
    return v ? v.replace(/\/+$/, "") : "http://127.0.0.1:9090";
  }

  function buildUrl(pathname, query) {
    const base = getBaseUrl();
    const path = pathname.startsWith("/") ? pathname : "/" + pathname;
    const qs = [];
    if (query) {
      Object.keys(query).forEach((k) => {
        const val = query[k];
        if (val === void 0 || val === null) return;
        qs.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(val)));
      });
    }
    return qs.length > 0 ? base + path + "?" + qs.join("&") : base + path;
  }

  // minimal base64 decoder (ASCII-safe, no dependency on atob/Buffer)
  function b64Decode(b64) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    b64 = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
    if (!b64) return "";
    const pad = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
    const clean = b64.slice(0, b64.length - pad);
    let out = "";
    for (let i = 0; i < clean.length; i += 4) {
      const chunk = clean.slice(i, i + 4);
      const c = [0, 0, 0, 0];
      for (let j = 0; j < 4; j++) {
        c[j] = j < chunk.length ? chars.indexOf(chunk[j]) : 0;
        if (c[j] < 0) c[j] = 0;
      }
      const n = (c[0] << 18) | (c[1] << 12) | (c[2] << 6) | c[3];
      out += String.fromCharCode((n >> 16) & 255);
      if (chunk.length > 2) out += String.fromCharCode((n >> 8) & 255);
      if (chunk.length > 3) out += String.fromCharCode(n & 255);
    }
    return out;
  }

  const SECRET_CANDIDATES = [
    "/sdcard/Download/eryu_extract/eryu-main/server/.secret",
    "/storage/emulated/0/Download/eryu_extract/eryu-main/server/.secret",
    "/sdcard/Download/eryu_server/.secret"
  ];

  async function readSecretFile() {
    if (typeof Tools === "undefined" || !Tools.Files || typeof Tools.Files.readBinary !== "function") {
      return "";
    }
    for (let i = 0; i < SECRET_CANDIDATES.length; i++) {
      try {
        const p = SECRET_CANDIDATES[i];
        if (typeof Tools.Files.exists === "function") {
          const ex = await Tools.Files.exists(p);
          if (!ex || ex.exists === false) continue;
        }
        const rb = await Tools.Files.readBinary(p);
        const b64 = rb && (rb.contentBase64 || rb.base64);
        if (b64) {
          const text = b64Decode(b64).replace(/[\x00-\x1f]/g, "").trim();
          if (text) return text;
        }
      } catch (e) {
        // try next candidate
      }
    }
    return "";
  }

  async function getToken() {
    const fromEnv = (typeof getEnv === "function" ? getEnv("ERYU_TOKEN") : void 0) || "";
    const t = String(fromEnv || "").trim();
    if (t) return t;
    const fileToken = await readSecretFile();
    return fileToken || "";
  }

  function createHttpClient(timeoutMs) {
    return OkHttp.newBuilder()
      .connectTimeout(timeoutMs)
      .readTimeout(timeoutMs)
      .writeTimeout(timeoutMs)
      .build();
  }

  async function requestJson(options) {
    const timeoutMs = options.timeoutMs || 30000;
    const client = createHttpClient(timeoutMs);
    const req = client.newRequest().url(options.url).method(options.method);
    const headers = {
      Accept: "application/json",
      "User-Agent": "Operit-Eryu-Client/1.0"
    };
    const token = await getToken();
    if (token) {
      headers["X-Auth-Token"] = token;
    }
    if (options.headers) {
      Object.keys(options.headers).forEach((k) => {
        headers[k] = options.headers[k];
      });
    }
    req.headers(headers);
    if (options.body !== void 0 && options.body !== null && options.method !== "GET") {
      req.body(JSON.stringify(options.body), "json");
    }
    const resp = await req.build().execute();
    if (!resp.isSuccessful()) {
      throw new Error(
        "Eryu API Error: " + resp.statusCode + " " + resp.statusMessage + "\n" + (resp.content || "")
      );
    }
    const text = resp.content;
    if (text && typeof text === "string") {
      try {
        return JSON.parse(text);
      } catch (e) {
        return { ok: true, raw: text };
      }
    }
    return resp.json ? resp.json() : {};
  }

  async function wrap(func, params, successMessage, failMessage) {
    try {
      const data = await func(params || {});
      const result = { success: true, message: successMessage, data };
      complete(result);
    } catch (error) {
      const result = {
        success: false,
        message: failMessage + ": " + String(error && error.message ? error.message : error),
        error_stack: String(error && error.stack ? error.stack : "")
      };
      complete(result);
    }
  }

  function queryOf(params, keys) {
    const q = {};
    (keys || []).forEach((k) => {
      const v = params[k];
      if (v !== void 0 && v !== null && String(v) !== "") q[k] = v;
    });
    return q;
  }

  function songOf(params) {
    const song = { songId: String(params.songId) };
    ["name", "artist", "cover"].forEach((k) => {
      if (params[k] !== void 0 && params[k] !== null && String(params[k]) !== "") song[k] = params[k];
    });
    return song;
  }

  // ---------- tool implementations ----------
  async function eryuSearch(params) {
    const limit = params.limit || 6;
    const url = buildUrl("/music/search", { q: params.q, limit });
    return requestJson({ method: "GET", url });
  }

  async function eryuGetUrl(params) {
    return requestJson({ method: "GET", url: buildUrl("/music/url", { id: params.id }) });
  }

  async function eryuGetStream(params) {
    return requestJson({ method: "GET", url: buildUrl("/music/stream", { id: params.id }) });
  }

  async function eryuGetLyric(params) {
    return requestJson({ method: "GET", url: buildUrl("/music/lyric", { id: params.id }) });
  }

  async function eryuGetPlaylist() {
    return requestJson({ method: "GET", url: buildUrl("/music/playlist", {}) });
  }

  async function eryuGetPlaylists() {
    return requestJson({ method: "GET", url: buildUrl("/music/playlists", {}) });
  }

  async function eryuGetPlaylistSongs(params) {
    return requestJson({ method: "GET", url: buildUrl("/music/playlists/songs", { id: params.id }) });
  }

  async function eryuGetRecent() {
    return requestJson({ method: "GET", url: buildUrl("/music/recent", {}) });
  }

  async function eryuGetProfile() {
    return requestJson({ method: "GET", url: buildUrl("/music/profile", {}) });
  }

  async function eryuGetDaily() {
    return requestJson({ method: "GET", url: buildUrl("/music/daily", {}) });
  }

  async function eryuGetMemory() {
    return requestJson({ method: "GET", url: buildUrl("/music/memory", {}) });
  }

  async function eryuGetStats() {
    return requestJson({ method: "GET", url: buildUrl("/music/stats", {}) });
  }

  async function eryuGetAnalyzeStatus(params) {
    return requestJson({ method: "GET", url: buildUrl("/music/analyze/status", { id: params.id }) });
  }

  async function eryuPlaylistAdd(params) {
    const body = { song: songOf(params) };
    if (params.by !== void 0 && String(params.by) !== "") body.by = params.by;
    return requestJson({ method: "POST", url: buildUrl("/music/playlist/add", {}), body });
  }

  async function eryuPlaylistRemove(params) {
    return requestJson({
      method: "POST",
      url: buildUrl("/music/playlist/remove", {}),
      body: { songId: String(params.songId) }
    });
  }

  async function eryuPlaylistsCreate(params) {
    return requestJson({
      method: "POST",
      url: buildUrl("/music/playlists/create", {}),
      body: { name: String(params.name) }
    });
  }

  async function eryuPlaylistsRename(params) {
    return requestJson({
      method: "POST",
      url: buildUrl("/music/playlists/rename", {}),
      body: { id: String(params.id), name: String(params.name) }
    });
  }

  async function eryuPlaylistsDelete(params) {
    return requestJson({
      method: "POST",
      url: buildUrl("/music/playlists/delete", {}),
      body: { id: String(params.id) }
    });
  }

  async function eryuPlaylistsAddSong(params) {
    const body = { playlistId: String(params.playlistId), song: songOf(params) };
    if (params.by !== void 0 && String(params.by) !== "") body.by = params.by;
    return requestJson({ method: "POST", url: buildUrl("/music/playlists/add-song", {}), body });
  }

  async function eryuPlaylistsRemoveSong(params) {
    return requestJson({
      method: "POST",
      url: buildUrl("/music/playlists/remove-song", {}),
      body: { playlistId: String(params.playlistId), songId: String(params.songId) }
    });
  }

  async function eryuRecentAdd(params) {
    const body = { song: songOf(params) };
    if (params.by !== void 0 && String(params.by) !== "") body.by = params.by;
    return requestJson({ method: "POST", url: buildUrl("/music/recent/add", {}), body });
  }

  async function eryuMemorySave(params) {
    const body = { songId: String(params.songId) };
    if (params.action !== void 0 && String(params.action) !== "") body.action = params.action;
    ["name", "artist", "notes", "feeling", "favoriteLines", "tags", "bpm", "duration"].forEach((k) => {
      if (params[k] !== void 0 && params[k] !== null && String(params[k]) !== "") body[k] = params[k];
    });
    if (params.by !== void 0 && String(params.by) !== "") body.by = params.by;
    return requestJson({ method: "POST", url: buildUrl("/music/memory", {}), body });
  }

  async function eryuAnalyze(params) {
    const body = { songId: String(params.songId) };
    ["name", "artist"].forEach((k) => {
      if (params[k] !== void 0 && String(params[k]) !== "") body[k] = params[k];
    });
    return requestJson({ method: "POST", url: buildUrl("/music/analyze", {}), body });
  }

  async function eryuListenTogether(params) {
    const body = { songId: String(params.songId) };
    ["name", "artist"].forEach((k) => {
      if (params[k] !== void 0 && String(params[k]) !== "") body[k] = params[k];
    });
    if (params.roam === true) body.roam = true;
    return requestJson({ method: "POST", url: buildUrl("/music/listen-together", {}), body });
  }

  async function eryuListenComplete(params) {
    const body = { songId: String(params.songId) };
    if (params.source !== void 0 && String(params.source) !== "") body.source = params.source;
    return requestJson({ method: "POST", url: buildUrl("/music/listen-complete", {}), body });
  }

  async function eryuRequest(params) {
    const method = String(params.method || "GET").toUpperCase();
    if (method !== "GET" && method !== "POST") {
      throw new Error("method must be GET or POST");
    }
    const path = String(params.path || "");
    if (!path.startsWith("/music")) {
      throw new Error("path must start with /music");
    }
    const q = queryOf(params.params || {}, Object.keys(params.params || {}));
    const options = { method, url: buildUrl(path, q) };
    if (method === "POST" && params.body) {
      options.body = params.body;
    }
    return requestJson(options);
  }

  // ---------- toolImpl & exports ----------
  var toolImpl = {
    eryu_search: (p) => wrap(eryuSearch, p, "\u641C\u7D22\u6210\u529F", "\u641C\u7D22\u5931\u8D25"),
    eryu_get_url: (p) => wrap(eryuGetUrl, p, "\u83B7\u53D6\u64AD\u653E\u5730\u5740\u6210\u529F", "\u83B7\u53D6\u64AD\u653E\u5730\u5740\u5931\u8D25"),
    eryu_get_stream: (p) => wrap(eryuGetStream, p, "\u6D41\u5A92\u4F53\u5730\u5740\u89E3\u6790\u6210\u529F", "\u6D41\u5A92\u4F53\u5730\u5740\u89E3\u6790\u5931\u8D25"),
    eryu_get_lyric: (p) => wrap(eryuGetLyric, p, "\u83B7\u53D6\u6B4C\u8BCD\u6210\u529F", "\u83B7\u53D6\u6B4C\u8BCD\u5931\u8D25"),
    eryu_get_playlist: (p) => wrap(eryuGetPlaylist, p, "\u83B7\u53D6\u5F53\u524D\u64AD\u653E\u5217\u8868\u6210\u529F", "\u83B7\u53D6\u5F53\u524D\u64AD\u653E\u5217\u8868\u5931\u8D25"),
    eryu_get_playlists: (p) => wrap(eryuGetPlaylists, p, "\u83B7\u53D6\u6B4C\u5355\u5217\u8868\u6210\u529F", "\u83B7\u53D6\u6B4C\u5355\u5217\u8868\u5931\u8D25"),
    eryu_get_playlist_songs: (p) => wrap(eryuGetPlaylistSongs, p, "\u83B7\u53D6\u6B4C\u5355\u6B4C\u66F2\u6210\u529F", "\u83B7\u53D6\u6B4C\u5355\u6B4C\u66F2\u5931\u8D25"),
    eryu_get_recent: (p) => wrap(eryuGetRecent, p, "\u83B7\u53D6\u64AD\u653E\u5386\u53F2\u6210\u529F", "\u83B7\u53D6\u64AD\u653E\u5386\u53F2\u5931\u8D25"),
    eryu_get_profile: (p) => wrap(eryuGetProfile, p, "\u83B7\u53D6\u7528\u6237\u8D44\u6599\u6210\u529F", "\u83B7\u53D6\u7528\u6237\u8D44\u6599\u5931\u8D25"),
    eryu_get_daily: (p) => wrap(eryuGetDaily, p, "\u83B7\u53D6\u6BCF\u65E5\u63A8\u8350\u6210\u529F", "\u83B7\u53D6\u6BCF\u65E5\u63A8\u8350\u5931\u8D25"),
    eryu_get_memory: (p) => wrap(eryuGetMemory, p, "\u83B7\u53D6\u6B4C\u66F2\u8BB0\u5FC6\u6210\u529F", "\u83B7\u53D6\u6B4C\u66F2\u8BB0\u5FC6\u5931\u8D25"),
    eryu_get_stats: (p) => wrap(eryuGetStats, p, "\u83B7\u53D6\u7EDF\u8BA1\u6210\u529F", "\u83B7\u53D6\u7EDF\u8BA1\u5931\u8D25"),
    eryu_get_analyze_status: (p) => wrap(eryuGetAnalyzeStatus, p, "\u83B7\u53D6\u5206\u6790\u72B6\u6001\u6210\u529F", "\u83B7\u53D6\u5206\u6790\u72B6\u6001\u5931\u8D25"),
    eryu_playlist_add: (p) => wrap(eryuPlaylistAdd, p, "\u52A0\u5165\u5F53\u524D\u64AD\u653E\u5217\u8868\u6210\u529F", "\u52A0\u5165\u5F53\u524D\u64AD\u653E\u5217\u8868\u5931\u8D25"),
    eryu_playlist_remove: (p) => wrap(eryuPlaylistRemove, p, "\u79FB\u9664\u5F53\u524D\u64AD\u653E\u5217\u8868\u6210\u529F", "\u79FB\u9664\u5F53\u524D\u64AD\u653E\u5217\u8868\u5931\u8D25"),
    eryu_playlists_create: (p) => wrap(eryuPlaylistsCreate, p, "\u521B\u5EFA\u6B4C\u5355\u6210\u529F", "\u521B\u5EFA\u6B4C\u5355\u5931\u8D25"),
    eryu_playlists_rename: (p) => wrap(eryuPlaylistsRename, p, "\u91CD\u547D\u540D\u6B4C\u5355\u6210\u529F", "\u91CD\u547D\u540D\u6B4C\u5355\u5931\u8D25"),
    eryu_playlists_delete: (p) => wrap(eryuPlaylistsDelete, p, "\u5220\u9664\u6B4C\u5355\u6210\u529F", "\u5220\u9664\u6B4C\u5355\u5931\u8D25"),
    eryu_playlists_add_song: (p) => wrap(eryuPlaylistsAddSong, p, "\u6B4C\u5355\u52A0\u6B4C\u6210\u529F", "\u6B4C\u5355\u52A0\u6B4C\u5931\u8D25"),
    eryu_playlists_remove_song: (p) => wrap(eryuPlaylistsRemoveSong, p, "\u6B4C\u5355\u79FB\u6B4C\u6210\u529F", "\u6B4C\u5355\u79FB\u6B4C\u5931\u8D25"),
    eryu_recent_add: (p) => wrap(eryuRecentAdd, p, "\u5199\u5165\u64AD\u653E\u5386\u53F2\u6210\u529F", "\u5199\u5165\u64AD\u653E\u5386\u53F2\u5931\u8D25"),
    eryu_memory_save: (p) => wrap(eryuMemorySave, p, "\u4FDD\u5B58\u6B4C\u66F2\u8BB0\u5FC6\u6210\u529F", "\u4FDD\u5B58\u6B4C\u66F2\u8BB0\u5FC6\u5931\u8D25"),
    eryu_analyze: (p) => wrap(eryuAnalyze, p, "\u89E6\u53D1\u5206\u6790\u6210\u529F", "\u89E6\u53D1\u5206\u6790\u5931\u8D25"),
    eryu_listen_together: (p) => wrap(eryuListenTogether, p, "\u4E00\u8D77\u542C\u4E0A\u62A5\u6210\u529F", "\u4E00\u8D77\u542C\u4E0A\u62A5\u5931\u8D25"),
    eryu_listen_complete: (p) => wrap(eryuListenComplete, p, "\u542C\u5B8C\u4E0A\u62A5\u6210\u529F", "\u542C\u5B8C\u4E0A\u62A5\u5931\u8D25"),
    eryu_request: (p) => wrap(eryuRequest, p, "\u8BF7\u6C42\u6210\u529F", "\u8BF7\u6C42\u5931\u8D25")
  };

  exports.eryu_search = toolImpl.eryu_search;
  exports.eryu_get_url = toolImpl.eryu_get_url;
  exports.eryu_get_stream = toolImpl.eryu_get_stream;
  exports.eryu_get_lyric = toolImpl.eryu_get_lyric;
  exports.eryu_get_playlist = toolImpl.eryu_get_playlist;
  exports.eryu_get_playlists = toolImpl.eryu_get_playlists;
  exports.eryu_get_playlist_songs = toolImpl.eryu_get_playlist_songs;
  exports.eryu_get_recent = toolImpl.eryu_get_recent;
  exports.eryu_get_profile = toolImpl.eryu_get_profile;
  exports.eryu_get_daily = toolImpl.eryu_get_daily;
  exports.eryu_get_memory = toolImpl.eryu_get_memory;
  exports.eryu_get_stats = toolImpl.eryu_get_stats;
  exports.eryu_get_analyze_status = toolImpl.eryu_get_analyze_status;
  exports.eryu_playlist_add = toolImpl.eryu_playlist_add;
  exports.eryu_playlist_remove = toolImpl.eryu_playlist_remove;
  exports.eryu_playlists_create = toolImpl.eryu_playlists_create;
  exports.eryu_playlists_rename = toolImpl.eryu_playlists_rename;
  exports.eryu_playlists_delete = toolImpl.eryu_playlists_delete;
  exports.eryu_playlists_add_song = toolImpl.eryu_playlists_add_song;
  exports.eryu_playlists_remove_song = toolImpl.eryu_playlists_remove_song;
  exports.eryu_recent_add = toolImpl.eryu_recent_add;
  exports.eryu_memory_save = toolImpl.eryu_memory_save;
  exports.eryu_analyze = toolImpl.eryu_analyze;
  exports.eryu_listen_together = toolImpl.eryu_listen_together;
  exports.eryu_listen_complete = toolImpl.eryu_listen_complete;
  exports.eryu_request = toolImpl.eryu_request;
})();
