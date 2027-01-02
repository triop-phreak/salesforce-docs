---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2262080f7b8535d87089ec6969ca37f79749f9c54265fd0eb3b76d3110a32599
title: Mule Maven プラグインを使用した Runtime Fabric へのアプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/deploy-to-rtf.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/deploy-to-rtf
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a4ff65b2e9206c383b68749a044bfd2054c575d63db630f23d922ce58f2a871f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Mule Maven プラグインを使用した Runtime Fabric へのアプリケーションのデプロイ

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">Mule Maven プラグインバージョン 3.0.0、3.1.0、3.1.1、3.1.2、3.1.3、3.1.4、3.1.5、3.1.6、3.1.7、3.8.3 は非推奨です。</td></tr></tbody></table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

Anypoint Runtime Manager を使用してアプリケーションを Anypoint Runtime Fabric にデプロイすることに加えて、Mule Maven プラグインを使用してアプリケーションをデプロイすることもできます。これを行うには、特定の前提条件を満たし、Runtime Fabric デプロイメント戦略をプロジェクトの ​`pom.xml`​ ファイルで定義する必要があります。

別の方法を使用して Runtime Fabric にアプリケーションをデプロイする場合は、以下を参照してください。

- [Runtime Manager を使用した Runtime Fabric へのアプリケーションのデプロイ](https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric)

## [](#前提条件)前提条件

- Mule Maven プラグインがプロジェクトに追加されていることを確認する
    
    手順については、​[「Mule Maven プラグインを Mule プロジェクトに追加する」](https://docs.mulesoft.com/jp/mule-runtime/4.9/mmp-concept#add-mmp)​を参照してください。
- Runtime Fabric へのデプロイに必要なリソースの数を理解し、使用できる  
    詳細は、[Allocating Resources for Application Deployment on Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/deploy-resource-allocation-self-managed)を参照してください。
- アプリケーションが Exchange ですでにパブリッシュされている  
    [「Maven を使用した Exchange アセットのパブリッシュとデプロイ」](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven)​を参照してください。

## [](#deploying-to-rtf)Runtime Fabric デプロイメント戦略の設定

`plugin`​ 要素内に Runtime Fabric デプロイメント用の設定を追加し、次のプレースホルダーの値を Runtime Fabric 情報で置き換えます。

```xml
<plugin>
  <groupId>org.mule.tools.maven</groupId>
  <artifactId>mule-maven-plugin</artifactId>
  <version>3.7.1</version>
  <extensions>true</extensions>
  <configuration>
    <runtimeFabricDeployment>
      <uri>https://anypoint.mulesoft.com</uri>
      <muleVersion>4.3.0</muleVersion>
      <username>user</username>
      <password>pass</password>
      <applicationName>newapp</applicationName>
      <target>rtf</target>
      <environment>Sandbox</environment>
      <provider>MC</provider>
      <replicas>1</replicas>
      <properties>
        <key>value</key>
      </properties>
      <deploymentSettings>
        <enforceDeployingReplicasAcrossNodes>false</enforceDeployingReplicasAcrossNodes>
        <updateStrategy>recreate</updateStrategy>
        <clustered>false</clustered>
        <forwardSslSession>false</forwardSslSession>
        <lastMileSecurity>false</lastMileSecurity>
        <resources>
          <cpu>
            <reserved>20m</reserved>
            <limit>1500m</limit>
          </cpu>
          <memory>
            <reserved>700Mi</reserved>
          </memory>
        </resources>
        <http>
          <inbound>
            <publicUrl>url</publicUrl>
          </inbound>
        </http>
      </deploymentSettings>
    </runtimeFabricDeployment>
  </configuration>
</plugin>
```

## [](#runtime-fabric-へのデプロイ)Runtime Fabric へのデプロイ

プロジェクトのフォルダーのコマンドラインから、アプリケーションをパッケージ化してデプロイゴールを実行します。

```bash
mvn clean deploy -DmuleDeploy
```

### [](#exchange-のスナップショットアセット)Exchange のスナップショットアセット

Exchange のスナップショットアセットを Runtime Fabric にデプロイすることもできます。

開発フェーズとテストフェーズで Anypoint Exchange の ​`SNAPSHOT`​ バージョンアセットを使用して、些細な変更でアプリケーションのバージョン番号を増分することを回避できます。​`SNAPSHOT`​ バージョンのアプリケーションが Anypoint Exchange で上書きされたら、Mule Maven プラグインを使用して ​`SNAPSHOT`​ バージョンのアプリケーションを Runtime Fabric に再デプロイし、最新の変更をデプロイできます。

スナップショットアセットを Anypoint Exchange にパブリッシュする方法についての詳細は、​[アセットライフサイクル状態](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven#asset-lifecycle-state)​を参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>アプリケーションのスナップショットを更新するたびに、アプリケーションを再デプロイして最新のスナップショットバイナリで更新します。</p>
</div>
<div class="paragraph">
<p>スナップショットアセットはデプロイメント後に変更される可能性があるため、本番環境にはデプロイしないでください。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#runtime-fabric-への再デプロイ)Runtime Fabric への再デプロイ

アプリケーションを再デプロイするには、デプロイしたときと同じコマンドを実行します。  
Runtime Fabric は、デプロイしたアプリケーションを書き込み直します。

## [](#authentication-のメソッド)Authentication のメソッド

Mule Maven プラグインを使用してアプリケーションをデプロイする場合には、デプロイメントプラットフォームに対して認証するためのログイン情報をいくつかの方法で提供できます。使用する認証方法に応じて、デプロイメント設定で指定するパラメーターが異なります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">認証方法</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">設定パラメーター</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ユーザー名とパスワード</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Runtime Fabric のユーザー名とパスワードを使用して認証します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>username</code><br></p>
</li>
<li>
<p><code>password</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>サーバー</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Maven サーバーに保存されているログイン情報を使用します。Maven の ​<code>settings.xml</code>​ ファイル内で設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>server</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>認証トークン</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>認証トークンを使用してプラットフォームにアクセスします。<br>
  サポートされているシングルサインオン (SSO) 種別は​<a href="https://docs.mulesoft.com/jp/access-management/external-identity" class="xref page">「ID 管理」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>authToken</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーション</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションを使用して Anypoint Platform と通信することで、プログラムによって認証を実行します。<br>
  接続アプリケーションのログイン情報に ​<code>Design Center Developer</code>​ アクセススコープが設定されている必要があります。<br>
  接続アプリケーションを作成する手順は、​<a href="https://docs.mulesoft.com/jp/access-management/connected-apps-developers" class="xref page">「開発者向けの接続アプリケーション」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>connectedAppClientId</code><br></p>
</li>
<li>
<p><code>connectedAppClientSecret</code><br></p>
</li>
<li>
<p><code>connectedAppGrantType</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

設定パラメーターの詳細は、​[Runtime Fabric デプロイメントのパラメーターリファレンス](#rtf-deploy-reference)​を参照してください。

## [](#rtf-deploy-reference)Runtime Fabric デプロイメントのパラメーターリファレンス

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">パラメーター</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>runtimeFabricDeployment</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>最上位要素</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>uri</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform URI。<br>
設定しない場合、デフォルトの https://anypoint.mulesoft.com になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>muleVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Runtime Fabric インスタンスで実行する Mule Runtime Engine のバージョン。 <br>
この値がアプリケーションで最小限必要な Mule バージョン以上であることを確認します。  デフォルトでは、使用可能な最新の Mule バージョンが選択されます。<br>
値の例: <code>4.6.0</code>​ ではデフォルトで Edge チャネルと Java 8 になる最新のビルドが選択されます。異なる LTS または Edge の選択や Java バージョンを選択する場合は、​<code>4.6.0:1e-java17</code>​ のように完全な Mule バージョン名を指定します。<br>
デプロイメントに Mule Maven プラグインバージョン 3.8.0 および 4.0.0 を使用している場合、​<code>muleVersion</code>​ プロパティで ​<code>releaseChannel</code>​ と ​<code>javaVersion</code>​ を指定できません。これらのプロパティを指定するには、プラグインをバージョン 4.1.1 以降にアップグレードします。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>releaseChannel</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Mule イメージを選択するために使用されるリリースチャネル名を設定します。サポートされている値は、​<code>NONE</code>​、​<code>EDGE</code>​、​<code>LTS</code>​ です。デフォルトでは、この値は ​<code>EDGE</code>​ に設定されています。選択されたリリースチャネルが存在しない場合、エラーが発生します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>javaVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイで使用される Java バージョンを設定します。サポートされている値は ​<code>8</code>​ と ​<code>17</code>​ です。デフォルトでは、この値は ​<code>8</code>​ に設定されています。選択された Java バージョンが存在しない場合、エラーが発生します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>username</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform ユーザー名</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform ログイン情報を使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>password</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform パスワード</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform ログイン情報を使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>applicationName</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>アプリケーションのデプロイ後に Runtime Manager に表示されるアプリケーション名。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>target</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>アプリケーションをデプロイする Runtime Fabric 対象名。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>provider</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>プロバイダー MC (MuleSoft コントロールプレーン) は、デプロイメントが Anypoint Runtime Manager を介して管理されていることを示します。Runtime Fabric では ​<code>MC</code>​ に設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>environment</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>対象の Anypoint Platform 環境。<br>
この値は、次のように Anypoint Platform アカウントで設定された環境に一致する必要があります。<br></p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;environment&gt;Sandbox&lt;/environment&gt;</code></pre>
</div>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>replicas</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイする Mule アプリケーションのレプリカまたはインスタンスの数を指定します。アプリケーションあたりのレプリカの最大数は 16 です。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>autoscaling</code>​ が ​<code>false</code>​ に設定されている場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>businessGroup</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイメントのビジネスグループパス<br>
親組織から対象ビジネスグループへの完全な階層パスを指定します。次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;businessGroup&gt;ParentOrg\SubOrg1\myBusinessGroup&lt;/businessGroup&gt;</code></pre>
</div>
</div>
<div class="paragraph">
<p>この値は、​<code>businessGroupId</code>​ が設定されている場合は省略されます。​<code>businessGroup</code>​ と ​<code>businessGroupId</code>​ が設定されていない場合、値はデフォルトでユーザーのメインビジネスグループになります。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>businessGroupId</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイメントのビジネスグループ ID<br>
ビジネスグループパスを指定する代わりにビジネスグループ ID を指定してアプリケーションをデプロイできます。​<code>businessGroupId</code>​ と ​<code>businessGroup</code>​ が設定されていない場合、値はデフォルトでユーザーのメインビジネスグループになります。<br>
特定のビジネスグループへのアクセス権のみがあり、親組織へのアクセス権がない場合は、ビジネスグループ ID は必須パラメーターです。<br>
このパラメーターは、プラグインバージョン 3.2.7 以降で使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>deploymentTimeout</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイメントプロセスの開始からアーティファクトがデプロイされたことの確認までの許容される経過時間 (ミリ秒)</p>
</div>
<div class="paragraph">
<p>デフォルト値は ​<code>1000000</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>server</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Platform ログイン情報を持つ Maven サーバー<br>
これは、Maven ​<code>settings.xml</code>​ ファイルに保存されたログイン情報を使用する場合のみ必要です。これは Mule サーバー名ではありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>properties</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>最上位要素<br>
デプロイする Mule アプリケーションのプロパティを設定する必要がある場合、最上位要素 ​<code>&lt;properties&gt;</code>​ を使用できます。</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;properties&gt;
  &lt;key&gt;value&lt;/key&gt;
&lt;/properties&gt;</code></pre>
</div>
</div>
<div class="paragraph">
<p>次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;properties&gt;
  &lt;http.port&gt;8081&lt;/http.port&gt;
&lt;/properties&gt;</code></pre>
</div>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>secureProperties</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>最上位要素<br>
<code>secureProperties</code>​ 最上位要素を使用して Mule アプリケーションのプロパティを設定し、値を保存する前に暗号化するように Runtime Fabric に指示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;secureProperties&gt;
  &lt;key&gt;value&lt;/key&gt;
&lt;/secureProperties&gt;</code></pre>
</div>
</div>
<div class="paragraph">
<p>次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;secureProperties&gt;
  &lt;http.port&gt;8081&lt;/http.port&gt;
&lt;/secureProperties&gt;</code></pre>
</div>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>skip</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>true</code>​ に設定すると、プラグインデプロイメントゴールをスキップします。<br>
デフォルト値は ​<code>false</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>skipDeploymentVerification</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>true</code>​ に設定すると、デプロイされるアプリケーションの検証をスキップします。<br>
デフォルト値は ​<code>false</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>authToken</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>プラットフォームにアクセスするための認証トークンを指定します。ユーザー名とパスワードを設定する代わりに、この認証方式を使用できます。<br>
サポートされているシングルサインオン (SSO) 種別は​<a href="https://docs.mulesoft.com/jp/access-management/external-identity" class="xref page">「ID 管理」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>認証トークンを使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>connectedAppClientId</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションの ​<code>clientID</code>​ 値を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションログイン情報を使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>connectedAppClientSecret</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションのシークレットキーを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションログイン情報を使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<code>connectedAppGrantType</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>サポートされている唯一の接続種別、​<code>client_credentials</code>​ を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>接続アプリケーションログイン情報を使用してログインする場合のみ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>deploymentSettings</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><a href="#deployment-settings">deploymentSettings リファレンス</a>​で説明されているいずれかのパラメーター</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#deployment-settings)deploymentSettings パラメーターリファレンス

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">パラメーター</th>
<th class="tableblock halign-left valign-middle">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>enforceDeployingReplicasAcrossNodes</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>異なるノード間でレプリカのデプロイメントを適用します。デフォルト値は ​<code>false</code>​ です。</p>
</div>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;enforceDeployingReplicasAcrossNodes&gt;false&lt;/enforceDeployingReplicasAcrossNodes&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>updateStrategy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">使用可能な値</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>rolling</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">レプリカを増分的に更新することで、可用性を維持します。成功するには、レプリカに相当する 1 つの追加リソースが必要です。<br>
<code>enforceDeployingReplicasAcrossNodes</code>​ が有効になっている場合、設定できるレプリカの最大数はノードの総数より 1 つ少なくなります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>recreate</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再デプロイメントの前にレプリカを終了します。再デプロイメントは ​<code>rolling</code>​ よりも迅速で、追加リソースは必要ありません。<br>
<code>enforceDeployingReplicasAcrossNodes</code>​ が有効になっている場合、設定できるレプリカの最大数はノードの数と同じです。</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>デフォルト値は ​<code>rolling</code>​ です。</p>
</div>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;updateStrategy&gt;recreate&lt;/updateStrategy&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>forwardSslSession</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>セッション中に SSL 転送を有効にします。デフォルト値は ​<code>false</code>​ です。</p>
</div>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;forwardSslSession&gt;true&lt;/forwardSslSession&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>clustered</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>アプリケーションの複数のレプリカでのクラスタリングを有効にします。デフォルト値は ​<code>false</code>​ です。<br></p>
</div>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
    &lt;clustered&gt;true&lt;/clustered&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>lastMileSecurity</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Last-Mile セキュリティを有効化して、このアプリケーションによって復号化される HTTPS 接続を転送します。<br>
このためには SSL 証明書を Mule アプリケーションに含む必要があり、より多くの CPU リソースも必要です。デフォルト値は ​<code>false</code>​ です。<br>
設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
    &lt;lastMileSecurity&gt;true&lt;/lastMileSecurity&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>resources</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><code>cpu</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>reserved</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの各レプリカに割り当てるコア数を指定します。デフォルト値は 0.5 vCore です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>limit</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの各レプリカに割り当てる最大コア数を指定します。<br>
  ​<code>reserved</code>​ 設定が存在する場合、この値がそれ以上であることを確認してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><code>memory</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>reserved</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの各レプリカに割り当てるメモリ量を指定します。デフォルト値は 700 MB です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>limit</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションレプリカごとに割り当てる最大メモリを指定します。​<code>reserved</code>​ 設定が存在する場合、この値がそれ以上であることを確認してください。</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;resources&gt;
    &lt;cpu&gt;
      &lt;reserved&gt;20m&lt;/reserved&gt;
      &lt;limit&gt;1500m&lt;/limit&gt;
    &lt;/cpu&gt;
    &lt;memory&gt;
      &lt;reserved&gt;700Mi&lt;/reserved&gt;
    &lt;/memory&gt;
  &lt;/resources&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>http</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><code>inbound</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>publicURL</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイされるアプリケーションの URL。</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>ワイルドカード URL を使用した設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;http&gt;
    &lt;inbound&gt;
      &lt;publicUrl&gt;myapp.example.com&lt;/publicUrl&gt;
    &lt;/inbound&gt;
  &lt;/http&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div>
<div class="paragraph">
<p>単一証明書の単一 URL を使用した設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;http&gt;
    &lt;inbound&gt;
      &lt;publicUrl&gt;wwww.example.com/myapp&lt;/publicUrl&gt;
    &lt;/inbound&gt;
  &lt;/http&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div>
<div class="paragraph">
<p>Runtime Fabric BYOK の設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;http&gt;
    &lt;inbound&gt;
      &lt;publicUrl&gt;https://www.example.com/myapp&lt;/publicUrl&gt;
    &lt;/inbound&gt;
  &lt;/http&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>persistentObjectStore</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>永続的なオブジェクトストアを使用するように Mule アプリケーションを設定します。デフォルトでは、これは ​<code>false</code>​ に設定されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>jvm</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>args</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションのデプロイ時に Runtime Fabric に渡す JVM 引数を指定します。各引数を区切るには空白を使用します。</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;jvm&gt;
    &lt;args&gt;
      -XX:MaxMetaspaceSize=500m -XX:MaxRAMPercentage=60.0
    &lt;/args&gt;
  &lt;/jvm&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>generateDefaultPublicUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>このパラメーターが true に設定されている場合、Runtime Fabric は、デプロイ済みアプリケーションの公開 URL を生成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>disableAmLogForwarding</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Anypoint Monitoring へのアプリケーションレベルログの転送を無効にします。デフォルトでは、これは ​<code>false</code>​ に設定されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>autoscaling</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>デプロイメントおよび再デプロイメント操作で CPU ベースの水平自動スケーリング設定を指定します。autoscaling が無効になっていて、​<code>minReplicas</code>​ および ​<code>maxReplicas</code>​ 項目が指定されている場合、それらは ​<code>target.replicas</code>​ 項目の値と一致している必要があります。​<a href="https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling" class="xref page">「トレースデータ収集の有効化」</a>​を参照してください。
設定例:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;deploymentSettings&gt;
  &lt;autoscaling&gt;
    &lt;enabled&gt;true&lt;/enabled&gt;
    &lt;minReplicas&gt;1&lt;/minReplicas&gt;
    &lt;maxReplicas&gt;2&lt;/maxReplicas&gt;
  &lt;/autoscaling&gt;
&lt;/deploymentSettings&gt;</code></pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#ログイン情報の暗号化)ログイン情報の暗号化

デプロイするときに暗号化ログイン情報を使用するには、Maven マスター暗号化パスワードおよび ​`settings-security.xml`​ ファイルをセットアップする必要があります。

1. Maven 設定のマスターパスワードを作成します。
    
    mvn --encrypt-master-password <yourMasterPassword>
    
    Maven はマスターパスワードを暗号化して返します。
    
    {l9vZ2uM5SdgHy+H12z4pX7LEOZn3Kbnqmt3kIquLjnQ=}
2. ~/.m2 リポジトリで ​`settings-security.xml`​ ファイルを作成し、暗号化マスターパスワードを追加します。
    
    ```xml
    <settingsSecurity>
      <master>{l9vZ2uM5SdgHy+H12z4pX7LEOZn3Kbnqmt3kIquLjnQ=}</master>
    </settingsSecurity>
    ```
3. Anypoint Platform パスワードを暗号化します。
    
    mvn --encrypt-password <yourAnypointPlatformPassword>
    
    Maven は Anypoint Platform パスワードを暗号化して返します。
    
    {HTWFGH5BG9QmvJ1B=}
4. 暗号化 Anypoint Platform パスワードを ​`settings.xml`​ ファイルの <server> セクションに追加します。
    
    ```xml
    <settings>
     ...
      <servers>
       ...
        <server>
          <id>my.anypoint.credentials</id>
          <username>my.anypoint.username</username>
          <password>{HTWFGH5BG9QmvJ1B=}</password>
        </server>
       ...
      </servers>
     ...
    </settings>
    ```
5. 設定デプロイメントで、​`settings.xml`​ ファイルで設定されたサーバー ID を挿入するログイン情報を参照します。
    
    ```xml
    <plugin>
      ...
      <configuration>
        ...
        <runtimeFabricDeployment>
          ...
          <server>my.anypoint.credentials</server>
          ...
        </runtimeFabricDeployment>
        ...
      </configuration>
      ...
    <plugin>
    ```
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ユーザー名とパスワードがデプロイメント設定で設定されていると、定義されたサーバー ID が上書きされるため、設定されていないことを確認してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Mule Maven プラグイン](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)