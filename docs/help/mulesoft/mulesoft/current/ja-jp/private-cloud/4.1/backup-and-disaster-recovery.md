---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 250cbeea31fb86e9e5afc2f86967a971db30ab05f7991c118b23f4c14780667f
title: Anypoint Platform PCE でのバックアップおよび復元の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.1/backup-and-disaster-recovery.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.1/backup-and-disaster-recovery
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f9b9b9ce7fa1d2e635d97717943ab44a63513b772e7912f76d33e4e956cbf8e
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
# Anypoint Platform PCE でのバックアップおよび復元の設定

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) では、頻繁なバックアップが設定および実行されるように、NFS サーバーをインストールして設定し、管理する必要があります。

データを保持するには、次の操作を実行します。

- 自動バックアップを有効にしてシステム障害や運用上の問題から保護する。
- ニーズに応じて、日次以上の頻度でバックアップをスケジュールする。
- バックアップを Anypoint Platform クラスター外に保存する。

バックアップおよび復元プロセスは、Anypoint Platform PCE API で制御します。

## [](#バックアップを作成する)バックアップを作成する

バックアップを作成するには、次のコマンドを実行します。

`curl -k <platform-dns>/platform/backup-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz", "nfs-server": "${fileSystemDns}", "nfs-path": "/"}'`

### [](#バックアップコンテンツ)バックアップコンテンツ

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">情報</th>
<th class="tableblock halign-left valign-top">Anypoint Platform PCE バックアップに含まれるかどうか</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データベース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">シークレット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store (オブジェクトストア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">免責事項設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMTP 設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DNS 設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プラットフォーム証明書</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NFS 設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NFS ファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドライブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイム*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring メトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

\*Anypoint Platform PCE には、名前や状況など、ランタイムに関する情報のみが含まれます。

## [](#システムの復元を実行する)システムの復元を実行する

システムの復元を実行する前の次の点を考慮してください。

- 復元を実行する前に、バックアップに含まれない特定の設定 (NFS、証明書、DNS など) を定義します。
- バックアップは異なるバージョンの Anypoint Platform PCE 間で移行できないため、新しいインストールはバックアップのバージョンと一致している必要があります。

復元を実行するには、次のコマンドを実行します。

`curl -k <platform-dns>/platform/restore-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz", "nfs-server": "${fileSystemDns}", "nfs-path": "/"}`

バックアップファイルは NFS ストレージに保存されます。

## [](#関連情報)関連情報

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.1/operating-about)
- [Anypoint Platform Private Cloud のインストール](https://docs.mulesoft.com/jp/private-cloud/4.1/install-workflow)
- [Anypoint Platform Private Cloud のアップグレード](https://docs.mulesoft.com/jp/private-cloud/4.1/upgrade)