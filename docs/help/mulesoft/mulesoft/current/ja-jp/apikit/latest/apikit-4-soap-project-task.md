---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85b0a32d23a0169674bc35c0dc1f52fee36fd4d03695252790b5fed5489885af
title: APIkit for SOAP プロジェクトの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-4-soap-project-task.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-4-soap-project-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bece60f6b8bfdb85600f6e7855c579b014f22219763f96dd529373d02d1dcc12
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for SOAP プロジェクトの作成

SOAP API 仕様に基づいて新しい Mule プロジェクトを作成します。

始める前に、​[「APIkit for Soap を使用するための前提条件」](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-soap-prerequisites-task)​の要件を満たしていることを確認してください。

1. Anypoint Studio で、​**\[File (ファイル)\]**​ から ​**\[New (新規)\]**​ > ​**\[Mule Project (Mule プロジェクト)\]**​ を選択します。
    
    ![新規 Mule プロジェクトウィンドウで、project-name 項目、ランタイムエンジン、\[From Design Center or Local Files (Design Center またはローカルファイルから)\] タブ、およびファイルを参照するための展開アイコンが強調表示されています](_images/create-new-mule-project-soap.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>[Project Name (プロジェクト名)]</strong>​ に、プロジェクトの名前を入力します。<br>例: <code>soap-implementation</code>​。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>Mule Runtime Engine バージョンを選択します。<br>例: <code>Mule Server 4.2.2 EE</code>​。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>[API Specification (API 仕様)]</strong>​ で、​<strong>[From Design Center or Local Files (Design Center またはローカルファイルから)]</strong>​ を選択します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>[More actions (追加アクション)]</strong>​ メニューから ​<strong>[Browse Files (ファイルを参照)]</strong>​ を選択します。</td></tr></tbody></table>

1. サービスとポートを選択します。この例では、デフォルト値の ​`TshirtService`​ と ​`TshirtServicePort`​ を受け入れます。
    
    ![API 仕様ウィンドウのメニューから、サービスとポートが強調表示されていま。](/mulesoft/current/ja-jp/apikit/latest/_images/create-apikit-soap-project.png)
2. **\[Finish (完了)\]**​ をクリックします。
    
    新しいプロジェクトと、​`src/main/resources/api`​ フォルダー内の WSDL ファイルが表示されます。
3. キャンバス上の空白領域を右クリックして、​**\[Run Project (プロジェクトを実行)\]**​ を選択します。
4. SOAP UI クライアントで ​`http://localhost:8081/TshirtService/TshirtServicePort?wsdl`​ に移動します。
    
    SOAP サービスから WSDL ファイルのコンテンツが返されます。

WSDL ファイルを更新する場合は、WSDL ファイルを右クリックし、​**\[Mule\]**​ > ​**\[Generate Flows From WSDL (WSDL からフローを生成)\]**​ を選択してフローを再生成します。

## [](#関連情報)関連情報

- [実装する操作の特定](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-soap-fault-task)