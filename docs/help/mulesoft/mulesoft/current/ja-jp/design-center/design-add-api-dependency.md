---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d2df0d00f2e9f7cca5d0541eb831029110608ba6fbc43cf386894826abd2aa6b
title: API 仕様プロジェクトへの連動関係の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-add-api-dependency.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-add-api-dependency
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f0041d27cb6755bdb4ef698ceec2787d96801238e66187ab8c704d84a8dbb61f
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# API 仕様プロジェクトへの連動関係の追加

API 仕様または API フラグメントのプロジェクトでは、RAML フラグメント、OAS コンポーネント、JSON スキーマ、またはルールセットの連動関係を追加できます。連動関係は Anypoint Exchange で参照されるため、プロジェクトで直接編集することはできません。

プロジェクトをエクスポートする場合や、他のユーザーが Exchange からプロジェクトを RAML としてダウンロードする場合、生成される ZIP ファイルには参照された連動関係が含まれます。

<table><tbody><tr><td class="icon"><i class="fa icon-caution" title="Caution"></i></td><td class="content">参照される連動関係は、API Designer エディター以外のエディターで編集しないでください。プロジェクトをエクスポートして別のエディターで開き、参照された連動関係を編集してからプロジェクトをテキストエディターにインポートしようとすると、インポートは失敗します。<br>Studio では OAS 3.0 フラグメントはサポートされていません。</td></tr></tbody></table>

## [](#add-dependencies-to-api-project)API 仕様プロジェクトに連動関係を追加する

API 仕様プロジェクトに連動関係を追加する手順は、次のとおりです。

1. テキストエディターナビゲーションメニューで、​**\[Exchange dependencies (Exchange 連動関係)\]**​ アイコン (​![manage dependency versions design center d96c7](/mulesoft/current/ja-jp/design-center/_images/manage-dependency-versions-design-center-d96c7.png) アイコン"\]​) をクリックします。
2. 追加する連動関係種別の追加アイコン (+) をクリックします。
3. 連動関係のリストを絞り込むには、次の操作を行います。
    
    - 組織を選択する
    - キーワードで検索する
    - **\[Include versions in Development (開発中のバージョンを含む)\]**​ を選択する
4. 追加する連動関係バージョンを選択します。
    
    - 連動関係の最新以外のバージョンを使用するには、​**\[Version (バージョン)\]**​ ドロップダウンでその連動関係のバージョンを選択します。
    - 選択した連動関係のみを表示するには、​**\[Show selected only (選択済みのみを表示)\]**​ をクリックします。
    - 各フラグメントの名前の横でフラグメントの形式 (RAML、OAS、または JSON スキーマ) を確認できます。
5. **\[Add dependency (連動関係を追加)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API Designer では、連動関係は最大 1,000 個のファイル、300 MB 以下の合計ファイルサイズがサポートされています。</td></tr></tbody></table>

## [](#連動関係のコンテンツの表示)連動関係のコンテンツの表示

連動関係のコンテンツを表示するには、その連動関係のその他のオプションメニューアイコン (​![overflow menu icon](/mulesoft/current/ja-jp/design-center/_images/overflow-menu-icon.png "3 つの縦ドット")​) をクリックし、​**\[Show in Files (ファイルで表示)\]**​ または ​**\[Open in Exchange (Exchange で開く)\]**​ を選択します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>[Show in Files (ファイルで表示)]</strong>​ を選択すると、​<strong>[Files (ファイル)]</strong>​ セクションが展開されて、連動関係が ​<code>exchange_modules</code>​ セクションに表示されます。サブセクションは、参照される連動関係の URI に対応します。これは、そのアセット識別子、つまり Exchange の GAV (グループ ID、アセット ID、バージョン) になります。</td></tr></tbody></table>

API プロジェクトの作業を続行するには、​**\[Files (ファイル)\]**​ > API プロジェクトのファイル名をクリックします。

## [](#ruleset-dependencies)ルールセットの連動関係

Unresolved include directive in modules/ROOT/pages/design-add-api-dependency.adoc - include::design-center::partial$design-add-ruleset-dependencies.adoc\[\]

要アクションとしてプロジェクトが識別されていない場合でも、パブリッシュされたルールセットを連動関係として API プロジェクトに追加して API の準拠を前もって確認できます。

組織による検証の対象となるルールセットに API が準拠していない場合、メール通知が送信されます。 **\[Code in Design Center (Design Center のコード)\]**​ をクリックして API Designer を開くか、​**\[API Details in Exchange (Exchange の API の詳細)\]**​ をクリックして API アセットの \[Conformance Status (準拠状況)\] ページにリダイレクトできます。

1. API Designer のアセットバージョンに編集可能な分岐がある場合、欠落しているルールセットをタグ、カテゴリ、ライフサイクル状態で絞り込まれた状態で確認できるポップアップが表示されます。それらの検索条件を編集するには、​**\[Edit criteria (条件を編集)\]**​ をクリックします。完了したら、​**\[Add all rulesets (すべてのルールセットを追加)\]**​ をクリックします。  
    _結果_​: ルールセットがプロジェクトに追加されます。
2. API Designer のアセットバージョンに編集可能な分岐がない場合、プロジェクトの編集可能な分岐を選択するか、現在のバージョンから新しい分岐を作成できます。その後、欠落しているルールセットをその編集可能な分岐に追加できます。 分岐がある場合、欠落しているルールセットをタグ、カテゴリ、ライフサイクル状態で絞り込まれた状態で確認できるポップアップが表示されます。それらの検索条件を編集するには、​**\[Edit criteria (条件を編集)\]**​ をクリックします。完了したら、​**\[Add all rulesets (すべてのルールセットを追加)\]**​ をクリックします。  
    _結果_​: ルールセットがプロジェクトに追加されます。

## [](#fix-gov-issues)ルールセット検証の改善

ルールセットを連動関係として追加すると、ルールセットはデフォルトで自動的に検証されます。API とルールセットが複雑だと、計算される診断の数が増え、複数の自動検証がトリガーされる場合があります。

次の場合、検証にかかる時間が長くなります。

- API がモジュール化されているか、複雑な再帰型が含まれるか、循環参照が含まれる場合。
- 複数のルールセット連動関係を API プロジェクトに追加する場合。
- 大量のブラウザーリソースを消費している場合。

ルールセット検証時間を短縮する手順は、次のとおりです。

- 不要なブラウザータブまたはアプリケーションを閉じます。
- デバイスが効率的に実行されており、十分なメモリと CPU リソースがあることを確認します。
- 手動検証に切り替えます。これにより、複数の自動検証をトリガーして使用可能なリソースを枯渇させることなく、ルールセットごとに 1 回の検証が実行されます。

検証プロセスに時間がかかりすぎていると、警告メッセージが表示され、そのプロジェクトで自動検証が無効になることが通知されます。

- 手動モードに変更するには、​**\[Ok\]**​ をクリックします。
- 引き続き自動検証を使用するには、​**\[Cancel (キャンセル)\]**​ をクリックします。まだルールセットの自動検証に時間がかかりすぎている場合は、再び警告メッセージが表示されます。

自動検証と手動検証は API プロジェクトで切り替えることができます。これにより、その仕様でのみ検証設定が変更されます。

ルールセットの手動検証を有効にする手順は、次のとおりです。

1. テキストエディターの ​**\[Project Errors (プロジェクトエラー)\]**​ セクションで、​**\[Governance (ガバナンス)\]**​ タブを選択します。
2. **\[Governance auto-validation (ガバナンス自動検証)\]**​ アイコン (​![green governance auto validation](/mulesoft/current/ja-jp/design-center/_images/green-governance-auto-validation.png "Governance auto-validation (ガバナンス自動検証)")​) をクリックして、自動検証を無効にします。
3. **\[Validate for governance (ガバナンスの検証)\]**​ アイコン (​![validate for governance](/mulesoft/current/ja-jp/design-center/_images/validate-for-governance.png "Validate for governance (ガバナンスの検証)")​) をクリックして、手動検証を有効にします。
    
    これにより、複数の自動検証をトリガーして使用可能なリソースを枯渇させることなく、ルールセットごとに 1 回の検証が実行されます。

自動検証を再び有効にする手順は、次のとおりです。

1. テキストエディターの ​**\[Project Errors (プロジェクトエラー)\]**​ セクションで、​**\[Governance (ガバナンス)\]**​ タブを選択します。
2. \[auto-validation (自動検証)\] アイコン (​![red governance auto validation](/mulesoft/current/ja-jp/design-center/_images/red-governance-auto-validation.png "Governance auto-validation (ガバナンス自動検証)")​) をクリックして、自動検証を有効にします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">自動検証に時間がかかりすぎている場合は、再び警告メッセージが表示されます。</td></tr></tbody></table>

## [](#ガバナンス準拠状況の問題の修正)ガバナンス準拠状況の問題の修正

ルールセットを連動関係として追加したら、テキストエディターの ​**\[Project Errors (プロジェクトエラー)\]**​ セクションで準拠メッセージを確認できます。提供された情報を使用して、準拠の問題を修正し、API 仕様を再パブリッシュします。

## [](#関連情報)関連情報

- [API 仕様内の API 準拠の問題を検出](https://docs.mulesoft.com/api-governance/find-conformance-issues)
- [アセットの作成](https://docs.mulesoft.com/jp/exchange/to-create-an-asset)