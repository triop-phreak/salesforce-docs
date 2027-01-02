---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 468ca72c6aa402d690d571e6a3e63d4c61791b142cebf01068cb7b22076ffe7e
title: API Manager における API インスタンスのエクスポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/export-api-latest-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/export-api-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 395283d7db943a742790f4bb89274a2cdc6f0edd1ce22cf570bb9db93e3f660d
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API Manager における API インスタンスのエクスポート

API インスタンスを作成したらエクスポートできます。この場合、API インスタンスのエンドポイント設定と Exchange のアセットリレーションがエクスポートされます。その後、同じビジネスグループの別の環境にインポートして、新しい API インスタンスを作成できます。

次のようなエクスポートファイルが作成されます。

- ファイル形式: ZIP
- ファイル名形式: `{API name}-{version}-{API instance ID}`
- ファイルサイズ: 100 MB 以下

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>次の情報は、API インスタンスと一緒にエクスポートされません。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>クライアントプロバイダー設定 (API インスタンスをインポートするときに対象環境から抽出されます)。</p>
</li>
<li>
<p>アセットに保存されている情報 (契約、ポリシー、API 仕様など)。この情報を共有するために、API グループで API インスタンスを昇格できます。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

API インスタンスをエクスポートする

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、エクスポートする API の名前をクリックします。
3. **\[Actions (アクション)\]**​ をクリックして ​**\[Export API (API をエクスポート)\]**​ を選択します。
    
    これで、API インスタンスが正常にエクスポートされました。

## [](#関連情報)関連情報

- [API インスタンスの追加](https://docs.mulesoft.com/jp/api-manager/latest/api-instance-landing-page)
- [API グループの API インスタンスの昇格](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-promote-api-instance)