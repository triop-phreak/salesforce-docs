---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df517f98da9505b3db2746863ec9318cc84f5c2e80cf7b1592c993c19b56ab8e
title: ノードの更新
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.1/restarting-a-node.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.1/restarting-a-node
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 065e7b2887624f1c477917b574771087a0456529cb020ae98dd91770cbbd14cc
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
# ノードの更新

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

## [](#始める前に)始める前に

- すべてのクラスターでバックアップ手順をセットアップしてテストします。
- ノードのメンテナンスを開始する前に、障害によってデータが失われないようにバックアップを実行します。

## [](#クラスターノードの更新)クラスターノードの更新

各プロバイダーの詳細については、次のトピックを参照してください。

- [Rancher Kubernetes エンジン (RKE2) OS アップグレードプロセス](https://www.suse.com/support/kb/doc/?id=000021301)
- OpenShift: バージョン 4.16 以降、Machine Config Operator がクラスター更新プロセスの一環としてノードの OS 更新を管理します。ノード更新および Machine Config Operator の詳細については以下を参照してください。
    
    - [Openshift の最新情報](https://docs.openshift.com/container-platform/4.16/updating/understanding_updates/intro-to-updates.html)
    - [Openshift 更新サービス](https://docs.openshift.com/container-platform/4.16/updating/understanding_updates/intro-to-updates.html#update-service-about_understanding-openshift-updates)
    - [Machine Config Operator の機能](https://docs.openshift.com/container-platform/4.16/updating/understanding_updates/how-updates-work.html#mco-update-process_how-updates-work)

## [](#関連情報)関連情報

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.1/operating-about)