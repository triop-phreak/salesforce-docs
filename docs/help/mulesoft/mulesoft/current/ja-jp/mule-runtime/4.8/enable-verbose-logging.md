---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 553b6dbe72ac4a4636371c559b51a8a3feb2b236d9bedb4ded495444c8476774
title: 冗長ログの有効化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/enable-verbose-logging.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/enable-verbose-logging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9aa3e4bb4fb54c1fc1acb7682a9da4a085d14a75fee913ef5cd036e67867b03
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# 冗長ログの有効化

さまざまなモジュールやコネクタに対して冗長ログを有効にできます。アプリケーションのパフォーマンスに大きく影響するため、冗長ログはテストやトラブルシューティングでのみ使用してください。

## [](#冗長ログの設定)冗長ログの設定

冗長ログを設定するには、​`log4j2.xml`​ ファイルにエントリを追加し、対象とするコネクタやモジュールのパッケージ名を指定して、ログレベルを ​`DEBUG`​ に設定します。

次の例は、Anypoint Connector JMS (JMS Connector) のパッケージ名を探して冗長ログを設定する方法を示しています。

1. **\[Package Explorer\]**​ ビューで、JMS Connector パッケージライブラリを開きます。
2. `.jar`​ ファイル内で Mule 関連パッケージをすべて探します。
    
    !["開発環境のさまざまな Java パッケージおよびライブラリがリストされている \[Package Explorer](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/mruntime-verbose-log-package.png) ビュー"\]
3. `log4j2.xml`​ ファイルにエントリを追加し、パッケージ名を指定してログレベルを ​`DEBUG`​ に設定します。
    
    ```xml
    <Loggers>
        ...
        <AsyncLogger name="org.mule.extensions.jms" level="DEBUG"/>
        ...
    </Loggers>
    ```

## [](#一般的なコネクタパッケージ名)一般的なコネクタパッケージ名

探す手間を省けるように、一般的ないくつかの Anypoint Connector とそれぞれのパッケージ名を下表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Connector Name (コネクタ名)</th>
<th class="tableblock halign-left valign-top">Package Names (パッケージ名)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.service.http.impl.service.HttpMessageLogger</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.extension.salesforce</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FTP 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.extension.ftp</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SFTP 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.mule.extension.sftp</code>​</p>
</li>
<li>
<p><code>com.jcraft</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FTPS 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>com.mulesoft.extension.ftps</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>httpclient.wire.header</code>​</p>
</li>
<li>
<p><code>httpclient.wire.content</code>​</p>
</li>
<li>
<p><code>httpclient.wire</code>​</p>
</li>
<li>
<p><code>org.apache.commons.httpclient</code>​</p>
</li>
<li>
<p><code>org.apache.http</code>​</p>
</li>
<li>
<p><code>org.mule.module.netsuite</code>​</p>
</li>
<li>
<p><code>com.netsuite.webservices</code>​</p>
</li>
<li>
<p><code>org.mule.service.http.impl.service.HttpMessageLogger</code>​</p>
</li>
<li>
<p><code>org.mule.module.netsuite.extension.internal.connection.provider.soap.JavaWSDispatcher</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon SQS 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.mule.extension.sqs</code>​</p>
</li>
<li>
<p><code>org.apache.http</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Microsoft Dynamics 365 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.mule.service.http.impl.service.HttpMessageLogger</code>​</p>
</li>
<li>
<p><code>org.apache.http</code>​</p>
</li>
<li>
<p><code>org.mule.extension.microsoftdynamics365</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft SAP 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.modules.sap</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint MQ 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>com.mulesoft.extension.mq</code>​</p>
</li>
<li>
<p><code>com.mulesoft.mq</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Database 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.extension.db</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Microsoft SharePoint (バージョン 3.x) 用 Anypoint Connector</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>org.apache.http.wire</code>​</p>
</li>
<li>
<p><code>org.apache.http</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>