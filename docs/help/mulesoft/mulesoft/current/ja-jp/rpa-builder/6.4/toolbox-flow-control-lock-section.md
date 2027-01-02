---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d1fdaf02b9c99395bb04f1f8de07bc8f28b350334aa5701708edc8d03041b85
title: Lock Section
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-flow-control-lock-section.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-flow-control-lock-section
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78f00f6d0ddb5dd1282a669a2cbd7ce015ecb80b62557ed0b6fbb0649f2ec6d9
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Lock Section

複数の並列​_ワークフロー_​でファイルまたはメールボックスにアクセスする必要がある場合 (ロボットアプリケーションの場合など) に、​_Lock Section_​ アクションステップを使用してアクセスを同期します。ファイルを使用しているときに他の​_ワークフロー_​がそのファイルにアクセスできないようにすることで、同期を実現します。

_Lock Section_​ が使用される可能性がある通常のシナリオは、​_ワークフロー_​が異なるセッションで並列で実行される場合です。この場合、並列セキュアセッションを起動できる​_ロボットセキュア_​を使用します。上記の例などで並列セキュアセッションがサーバーの仮想マシンで実行されている場合、このサーバーの同期でファイルをロックすることで、特定のコンテンツを交互に読み出すことができます。

## [](#properties-プロパティ)Properties (プロパティ)

**Misc (その他)**

- **Lock Token (ロックトークン)**​ 個々のトークンをここに入力します。通常、並列で実行されている同一のインストールで仮想マシンを操作する場合のみ、個々のトークンが必要です。通常、トークンとして WorkflowGUID を使用することをお勧めします。
- **WorkflowGUID**​ この項目には、現在の​_ワークフロー_​の GUID (グローバル一意識別子) が表示されます。GUID は世界中のあらゆる場所で一意であることが意図されています。ただし、​_ロボットセキュア_​と個々の​_セキュアセッション_​を使用する並列の同一インストールでは、この ID が一意であることは保証されません。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#ウィザード)ウィザード

- **Lock on Workflow GUID (ワークフロー GUID でロック)**​ ​_ロボットセキュア_​を使用するときに、同じワークフローの並列実行をさまざまな​_セキュアセッション_​で同期する必要がある場合、このオプションを有効にします。アクティブなワークフローの ​**\[Lock Token (ロックトークン)\]**​ 項目に表示された GUID では、このオプションが使用可能になります。
- **Lock on user defined token (ユーザー定義トークンでロック)**​ ​_ロボットセキュア_​を使用して、同じワークフローの並列実行をさまざまな​_セキュアセッション_​で同期する必要がある場合、このオプションを有効にします。たとえば、仮想マシンおよび並列の同一インストールの場合です。このオプションでは、​**\[Lock Token (ロックトークン)\]**​ 項目に入力されたトークンを使用します。
- **Lock Token (ロックトークン)**​ 個々のトークンをここに入力します。\\ と / を除くすべての英数字を使用できます。