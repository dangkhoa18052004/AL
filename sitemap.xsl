<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="sitemap xhtml">

  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="vi">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Sitemap – AutomationLand</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f5f7fa;
            color: #1a1a2e;
            padding: 40px 20px;
          }
          .container { max-width: 960px; margin: 0 auto; }
          header {
            background: #0f3460;
            border-radius: 12px;
            padding: 28px 36px;
            margin-bottom: 28px;
            display: flex;
            align-items: center;
            gap: 16px;
          }
          header svg { flex-shrink: 0; }
          header h1 { color: #fff; font-size: 22px; font-weight: 700; }
          header p  { color: #a8c0e0; font-size: 13px; margin-top: 4px; }
          .stats {
            display: flex;
            gap: 16px;
            margin-bottom: 28px;
          }
          .stat-card {
            background: #fff;
            border-radius: 10px;
            padding: 18px 24px;
            flex: 1;
            box-shadow: 0 1px 4px rgba(0,0,0,.07);
            text-align: center;
          }
          .stat-card .num { font-size: 28px; font-weight: 700; color: #0f3460; }
          .stat-card .lbl { font-size: 12px; color: #888; margin-top: 2px; }
          table {
            width: 100%;
            border-collapse: collapse;
            background: #fff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 1px 4px rgba(0,0,0,.07);
          }
          thead tr { background: #0f3460; }
          thead th {
            color: #fff;
            text-align: left;
            padding: 14px 18px;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: .4px;
          }
          tbody tr { border-bottom: 1px solid #f0f0f0; transition: background .15s; }
          tbody tr:last-child { border-bottom: none; }
          tbody tr:hover { background: #f0f5ff; }
          tbody td { padding: 13px 18px; font-size: 13px; vertical-align: middle; }
          .url-cell a {
            color: #1a6fd4;
            text-decoration: none;
            word-break: break-all;
          }
          .url-cell a:hover { text-decoration: underline; }
          .badge {
            display: inline-block;
            padding: 3px 9px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 600;
          }
          .prio-high   { background: #d4edda; color: #1a7a3c; }
          .prio-medium { background: #fff3cd; color: #856404; }
          .prio-low    { background: #f8d7da; color: #842029; }
          .lang-tag {
            display: inline-block;
            background: #e8eeff;
            color: #3a5bd9;
            border-radius: 4px;
            padding: 2px 7px;
            font-size: 11px;
            font-weight: 600;
            margin: 1px;
          }
          .date { color: #666; white-space: nowrap; }
          footer {
            text-align: center;
            margin-top: 28px;
            font-size: 12px;
            color: #aaa;
          }
        </style>
      </head>
      <body>
        <div class="container">

          <header>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="10" fill="#1a6fd4"/>
              <path d="M10 20 Q20 8 30 20 Q20 32 10 20Z" fill="white" opacity=".9"/>
              <circle cx="20" cy="20" r="5" fill="#0f3460"/>
            </svg>
            <div>
              <h1>XML Sitemap – AutomationLand</h1>
              <p>https://automationland.vn — Danh sách tất cả các URL được index</p>
            </div>
          </header>

          <div class="stats">
            <div class="stat-card">
              <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></div>
              <div class="lbl">Tổng số URL</div>
            </div>
            <div class="stat-card">
              <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url[sitemap:priority >= 0.8])"/></div>
              <div class="lbl">Độ ưu tiên cao (≥ 0.8)</div>
            </div>
            <div class="stat-card">
              <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url[xhtml:link])"/></div>
              <div class="lbl">URL đa ngôn ngữ</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>URL</th>
                <th>Ngôn ngữ</th>
                <th>Cập nhật</th>
                <th>Tần suất</th>
                <th>Ưu tiên</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <xsl:sort select="sitemap:priority" order="descending" data-type="number"/>
                <tr>
                  <td style="color:#bbb;font-size:12px;"><xsl:value-of select="position()"/></td>
                  <td class="url-cell">
                    <a href="{sitemap:loc}" target="_blank" rel="noopener">
                      <xsl:value-of select="sitemap:loc"/>
                    </a>
                  </td>
                  <td>
                    <xsl:for-each select="xhtml:link">
                      <span class="lang-tag"><xsl:value-of select="@hreflang"/></span>
                    </xsl:for-each>
                    <xsl:if test="not(xhtml:link)">
                      <span class="lang-tag">vi</span>
                    </xsl:if>
                  </td>
                  <td class="date">
                    <xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/>
                  </td>
                  <td style="color:#666;">
                    <xsl:value-of select="sitemap:changefreq"/>
                  </td>
                  <td>
                    <xsl:variable name="p" select="number(sitemap:priority)"/>
                    <xsl:choose>
                      <xsl:when test="$p >= 0.8">
                        <span class="badge prio-high"><xsl:value-of select="sitemap:priority"/></span>
                      </xsl:when>
                      <xsl:when test="$p >= 0.6">
                        <span class="badge prio-medium"><xsl:value-of select="sitemap:priority"/></span>
                      </xsl:when>
                      <xsl:otherwise>
                        <span class="badge prio-low"><xsl:value-of select="sitemap:priority"/></span>
                      </xsl:otherwise>
                    </xsl:choose>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <footer>
            Generated by AutomationLand · <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URLs
          </footer>

        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
