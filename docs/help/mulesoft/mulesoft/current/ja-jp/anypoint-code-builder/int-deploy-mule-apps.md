---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 71f02e30708c7d145b9fd1dd937abb2c75e19d1dc8354b5c1896d262e5a14a64
title: Mule アプリケーションの CloudHub および CloudHub 2.0 へのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-deploy-mule-apps.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-deploy-mule-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7bf04390585dbd3234dd2b9a356a14717a20f84aa8537044b144639c36a6517
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Mule アプリケーションの CloudHub および CloudHub 2.0 へのデプロイ

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用して Mule アプリケーションを CloudHub にデプロイできます。

## [](#始める前に)始める前に

- [Web またはデスクトップ IDE をセットアップしてアクセスします](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)​。
- [インテグレーションを作成します](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-integrations)​。
- Postman や AdvancedRestClient などの REST クライアントをインストールします。

## [](#アプリケーションを-cloudhub-または-cloudhub-2-0-にデプロイする)アプリケーションを CloudHub または CloudHub 2.0 にデプロイする

CloudHub または CloudHub 2.0 にアプリケーションをデプロイすると、Anypoint Code Builder により ​`src/main/resources`​ ディレクトリ内でデフォルトの ​`deploy.json`​ または ​`deploy_ch2.json`​ ファイルが設定されます。 たとえば​[セキュアプロパティを作成する](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-secure-configs)​ためにデプロイメント時にプロパティを設定する場合、デプロイメントプロセス中に Anypoint Code Builder により ​`deploy.json`​ または ​`deploy_ch2.json`​ を変更するように促されます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>CloudHub 2.0 デプロイメントの場合、​<code>pom.xml</code>​ ファイルを更新する必要があります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Anypoint Platform ビジネスグループ (組織) ID と一致するように ​<code>groupId</code>​ を変更します。</p>
<div class="paragraph">
<p>詳細は、​<a href="#access-management::managing-business-groups.adoc#find-business-group-id" class="xref unresolved">「Find your Business Group ID (ビジネスグループ ID を見つける)」</a>​を参照してください。</p>
</div>
</li>
<li>
<p><code>version</code>​ から ​<code>-SNAPSHOT</code>​ サフィックスを削除します。</p>
</li>
<li>
<p>再デプロイ時に ​<code>version</code>​ を増分します。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

CloudHub または CloudHub 2.0 にアプリケーションをデプロイする手順は、次のとおりです。

1. デプロイする Mule アプリケーションの設定 XML ファイルを開きます。
2. ![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-deploy.png)​ (​**\[Deploy to CloudHub (CloudHub にデプロイ)\]**​) アイコンをクリックします。
    
    または、コマンドパレットを開き、​`[MuleSoft: Deploy to CloudHub (MuleSoft: CloudHub にデプロイ)]`​ を選択します。
3. 確認を促されたら、​**\[Allow (許可)\]**​ をクリックして、Anypoint Platform を使用したサインインを許可し、ビジネスグループを選択します。
4. デプロイメントに使用するビジネスグループを選択します。
5. VS Code コマンドパレットでプロンプトが表示されたら、デプロイメント対象として ​**\[CloudHub 2.0\]**​ または ​**\[CloudHub 1.0\]**​ を選択します。
    
    CloudHub 2.0 を選択すると、アプリケーションをデプロイするスペース (「myprivspace」など) を選択するよう求められます。
    
    プロジェクトに ​`deploy.json`​ または ​`deploy_ch2.json`​ ファイルがまだない場合、Anypoint Code Builder により、デプロイメント設定ファイルが作成されていることが示され、確認のためにそのファイルが自動的に開きます。次に例を示します。
    
    ![deploy.json ファイルの確認](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-deploy-json-desktop.png)
    
    CloudHub 2.0 にデプロイされたアプリケーションの場合、deploy\_ch2.json ファイルにデプロイメントモデルの値が含まれていることを確認します。これをデフォルト値の ​**rolling**​ に設定できます。
    
    `applicationName`​ プロパティでは、CloudHub のアプリケーションにアクセスするために使用する URL の一部を定義します。
    
    この名前は、CloudHub にデプロイされているすべてのアプリケーションで一意である必要があります。
6. デプロイメント設定を確認したら、​**\[Deploy (デプロイ)\]**​ をクリックしてアプリケーションを CloudHub または CloudHub 2.0 にデプロイします。VS Code ステータスバーには、デプロイメントの進行状況が表示されます。
7. プロンプトでデプロイ先の環境を選択します。
    
    Anypoint Code Builder によりアプリケーションがパッケージ化されて CloudHub または CloudHub 2.0 にデプロイされます。 **\[Mule Maven Output (Mule Maven 出力)\]**​ が選択された状態で \[Output (出力)\] パネルが開きます。
    
    ![\[Mule Maven Output (Mule Maven 出力)\] が選択されている \[Output (出力)\] パネル](_images/int-deploy-output.png)
8. デプロイメントが完了したら、​**\[Open in Runtime Manager (Runtime Manager で開く)\]**​ をクリックします。
    
    Anypoint Platform の Runtime Manager でアプリケーションが開きます。
    
    アプリケーションのドメイン名はさまざまですが、​`app-with-40-schedulers.us-w1.cloudhub.io`​ などの同様の構造に従います。
9. お気に入りの REST クライアントを開き、Runtime Manager に表示されているドメイン名 (​`http://app-with-100-schedulers.us-w1.cloudhub.io/api/flights`​ など) に対する GET 要求を実行します。

## [](#deploy-json-の値を変更する)deploy.json の値を変更する

Unresolved include directive in modules/ROOT/pages/int-deploy-mule-apps.adoc - include::anypoint-code-builder::partial$acb-deployment.adoc\[\]

## [](#デプロイメントプロパティ)デプロイメントプロパティ

Unresolved include directive in modules/ROOT/pages/int-deploy-mule-apps.adoc - include::anypoint-code-builder::partial$acb-deployment.adoc\[\]

## [](#関連情報)関連情報

- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)
- [Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)
- [Anypoint Runtime Manager](https://docs.mulesoft.com/jp/runtime-manager/)