---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3098be0e4d035bbb4e4f7005b2e31563ba05fa7d5524e80d9d849372fc4bebd
title: Anypoint API Governance の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-governance/index.md
canonical_url: https://docs.mulesoft.com/jp/api-governance/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4eb591f7eeed73ac2775084379cecb615881b1f34ffccd4ba737a0fb319d4eb
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
# Anypoint API Governance の概要

Anypoint API Governance は、API ライフサイクルの一部として API にガバナンスルールを適用できる、Anypoint Platform のコンポーネントです。

Anypoint API Governance では、次の作業を行うことができます。

- 組織の API 品質を改善する:
    
    管理対象 API の準拠の問題を特定し、それらを解決するための手順を実行します。
- ガバナンスのベストプラクティスを共有および適用する:
    
    ガバナンスルールセットをカスタマイズしてパブリッシュし、組織固有のベストプラクティスを開発者と共有および適用します。
- 設計時からデプロイメントで一貫したルールを適用する:
    
    ガバナンスルールセットを使用して、設計時の仕様からデプロイメント時のインスタンスまで、API の複数のアスペクトに一元化されたガバナンスを適用します。
- DevOps 組織内でガバナンスを適用する:
    
    CI/CD パイプラインで CLI コマンドを使用して、API Governance を自動化します。

## [](#anypoint-api-governance-の概要動画)Anypoint API Governance の概要動画

Anypoint API Governance の「Product Spotlight (製品スポットライト)」動画で Anypoint API Governance の概要を確認してください。

![](https://play.vidyard.com/7WKYVy5YMWeXAXH7Gu1gMb.jpg)

## [](#governance-コンソール)Governance コンソール

API Governance コンソールで、ガバナンス管理者は​[ガバナンスルールセット](#gov-rulesets)​を​[ガバナンスプロファイル](#gov-profiles)​に追加して、組織全体で複数の API にガバナンスルールセットを適用できます。API Governance コンソールには、検証されたすべての API の準拠の概要が表示されます。 API の準拠を監視し、準拠を改善するために開発者に通知します。

![API Governance コンソールのスクリーンショット](/mulesoft/current/ja-jp/api-governance/_images/api-gov-console.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><a href="#gov-profiles">ガバナンスプロファイル</a>​、​<a href="#governed-apis">ガバナンス状況</a>​、​<a href="#api-conformance">準拠状況</a>​、​<a href="#nonconformance-severity">重大度別非準拠</a>​の数値および視覚的な概要を確認します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>ガバナンスプロファイルまたは管理対象 API の概要リストの確認、絞り込み、検索を行います。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>準拠レポートを CSV 形式でエクスポートします。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>新しいプロファイルを追加します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>API の包括的なガバナンスレポートを確認します。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td>その他のオプションメニューから選択して、関連するアクションを実行します。選択したプロファイルまたは API のレポートをエクスポートしたり、プロファイルを表示、編集、削除したり、API オーナーに通知したり、Exchange で API を開いたりすることができます。</td></tr></tbody></table>

## [](#anypoint-platform-全体のガバナンス)Anypoint Platform 全体のガバナンス

Anypoint Platform コンソールで API 準拠情報を表示するだけでなく、開発者、アーキテクト、実装者は、次のツールを使用してガバナンス準拠情報を表示し、問題を修正するためのアクションを実行できます。

- Exchange
    
    - 開発者は、パブリッシュされた API 仕様の準拠状況の詳細を表示し、ルールセットを検出し、カスタムルールセットをパブリッシュできます。
    - 実装者は、ルールセットを表示して、API インスタンスの準拠の問題を修正する方法を決定できます。

- Design Center API Designer:
    
    - 開発者やアーキテクトは、ガバナンスルールセットを連動関係として API 仕様に直接適用して、API 設計フェーズで API 準拠を確認できます。

- API Manager:
    
    - 実装者は、包括的なガバナンスレポートを表示して、API インスタンスの準拠を確認できます。

## [](#anypoint-api-governance-の概念)Anypoint API Governance の概念

Anypoint API Governance を使用するために知っておく必要のある概念を次に示します。

ガバナンスプロファイル

ガバナンスプロファイルは、選択したガバナンスルールセットを絞り込んだ API グループに適用します。その後、API Governance はルールセットに対して API を検証し、ガバナンス準拠を判断します。

ガバナンスルールセット

ガバナンスルールセットは、Anypoint Platform の API から抽出されたメタデータに適用できる、ルールのコレクションまたはガイドラインです。ガバナンスルールセットを適用に使用できる例:

- 命名規則などの内部および外部のベストプラクティスのガイドライン
- 機密 API データ (HTTPS) の暗号化 (HTTPS) などの業界固有の政府標準

MuleSoft は、「Anypoint API Best Practices (Anypoint API ベストプラクティス)」、「OpenAPI Best Practices (OpenAPI ベストプラクティス)」、「Authentication Security Best Practices (認証セキュリティベストプラクティス)」、「Mule API Management Best Practices (Mule API 管理ベストプラクティス)」など、Exchange でいくつかのルールセットを提供しています。​**\[Rulesets (ルールセット)\]**​ 種別で検索を絞り込んで、Exchange のルールセットを発見できます。​[「アセットの検索」](https://docs.mulesoft.com/jp/exchange/to-find-info)​を参照してください。

管理対象 API

API は、少なくとも 1 つのガバナンスプロファイルの選択条件によって識別された場合に管理されます。API が管理されている場合、その API のすべてのバージョンが 1 つの管理対象 API とみなされます。サブスクリプション制限は、組織の購入済みの容量に基づいて設定されます。UI には使用量に関する情報が表示され、サブスクリプション容量に近づいたり超えたりしたときにアラートが表示されます。

API 準拠

API 準拠は、検証済み API が 1 つ以上のガバナンスルールセット内のすべての必須ルールに合格するかどうかを示します。複数のプロファイルが API を対象とする場合、その API が準拠するは、それらすべてのプロファイルのすべてのルールセットに合格する必要があります。

API 準拠は、REST API や AsyncAPI など、API Governance によってサポートされる API 種別のみに適用されます。

API

すべての側面を含む API 全体。Anypoint Platform では、管理する製品のコンテキストでは API の側面が単に API と呼ばれることもあります。たとえば、Exchange では、API が API の仕様、ドキュメント、カタログを指す場合があります。API Designer では、API が API 仕様を指す場合があります。API カタログでは、API が API のインスタンス、ポリシー、コントラクトを指す場合があります。

API の側面

API の各部。API の側面の例としては、仕様、インスタンス、カタログ情報、ドキュメントなどがあります。

API 仕様

API の機能と予期される動作、そして設計の基本理念やサポートされるデータ型などの詳細を定義します。API 仕様にはドキュメントと API 定義が含まれ、人間とソフトウェアが読むことのできるコントラクトを作成します。

API 実装

API を機能させるための API 仕様の具現化。

API インスタンス

API 実装のインスタンス化。API にはさまざまな環境やゲートウェイの複数のインスタンスを含めることができ、クライアントはこれらを使用して API コールを行うことができます。設定されていてもデプロイされていないインスタンスもこの側面の一部として取得されます。

インスタンスは、アップストリーム用の API のプロキシ、またはアプリケーションエンドポイントのいずれかです。

API ドキュメント

コンシューマーが API について理解して使用するのに役立ち、例、ユースケース、チュートリアルなどのコンテンツが含まれています。

API カタログ情報

名前、バージョン、オーナー (コンタクト)、タグ、カテゴリなど、API カタログの API のエントリに関連したプロパティ。 Anypoint Exchange では、これらのプロパティはアセットポータル情報で API アセットに関連付けられています。

## [](#関連情報)関連情報

- [Anypoint API Governance 入門](https://docs.mulesoft.com/jp/api-governance/get-started)
- [Anypoint Platform 用語集](https://docs.mulesoft.com/jp/general/glossary)