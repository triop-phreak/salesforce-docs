---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b6ef265fcddf90503cd50a63d01cdacd1d4c937dfcad5eb849d125103411a71
title: カスタムポリシーのコンパイル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pdk/1.4/policies-pdk-compile-policies.md
canonical_url: https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-compile-policies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 05782403d0249e05d943f91eb921044af8afc6be0f77aa99198bee0220a80e1f
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.4"
latest: false
---
# カスタムポリシーのコンパイル

`make build`​ コマンドを使用して、カスタムポリシーをコンパイルし、ポリシーのバイナリターゲットファイルを作成します。ポリシーのソースコードを編集したら、Flex Gateway にポリシーをデプロイする前に必ずカスタムポリシーをコンパイルする必要があります。

## [](#始める前に)始める前に

[policy-pdk-create-project.adoc](#policy-pdk-create-project.adoc) のすべての手順を完了していることを確認してください。

## [](#ビルドコマンドによるコンパイル)ビルドコマンドによるコンパイル

ポリシーをコンパイルするには、ポリシーのルートフォルダーから ​`make build`​ コマンドを実行します。

```ssh
make build
```

`make build`​ コマンドは以下のアクションを実行します。

1. `make build-asset-files`​ スクリプトを実行します。
2. `make build`​ コマンドを実行して、ポリシーを ​`WebAssembly`​ バイナリファイルにコンパイルします。
3. `make build-asset-files`​ スクリプトでは生成されない、ポリシーの実行に必要な追加設定ファイルを生成します。

`make build`​ コマンドは、生成されたファイルを​`ターゲット`​ディレクトリに出力します。

`make build`​ コマンドは、コンパイルされたアーティファクトを生成するために必要な回数だけ実行できます。カスタムポリシーをコンパイルして、ソースコードと設定の編集内容をコンパイルしたアーティファクトに含める必要があります。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ポリシーを初めてコンパイルするとき、Rust で最新バージョンの連動関係が取得されます。連動関係で {rust-ver-max-var} 以降の Rust バージョンが必要な場合、次のコマンドを使用して、連動関係の互換性のある最新バージョンを固定します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>cargo update -p &lt;conflicting_crate&gt; --precise &lt;major.minor.patch&gt;</pre>
</div>
</div>
</td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [PDK デバッグプレイグラウンドでのカスタムポリシーのデバッグ](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-debug-local)
- [カスタムポリシーの適用](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-apply-policies)
- [PDK のトラブルシューティング](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-troubleshooting)