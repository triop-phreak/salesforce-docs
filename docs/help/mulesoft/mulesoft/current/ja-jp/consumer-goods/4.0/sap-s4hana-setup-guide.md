---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55c791505808e5e502d2d4809bfbe8b162f304d67099cae3832798fbdebd18de
title: SAP S/4HANA セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/consumer-goods/4.0/sap-s4hana-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/consumer-goods/4.0/sap-s4hana-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea2e9f5810116b41d4140e0ca01544d0ceef291551f70b7c565dc78e6db88963
description: MuleSoft Documentation Site
products:
  - Consumer Goods
release: "4.0"
latest: false
---
# SAP S/4HANA セットアップガイド

S/4HANA Cloud SOAP アウトバウンドサービス (製品の複製: `productmdmbulkreplicaterequest`​) と S/4HANA Cloud SOAP Connector を Cloudhub にデプロイされた Mule アプリケーションとして設定およびテストする方法について説明します。

## [](#s4hana-での設定)S/4HANA での設定

S/4HANA で必要な設定を行う手順は、次のとおりです。

1. 対応する Fiori アプリケーションで​**通信システム**​を作成します。この通信システムは、S/4HANA Cloud SOAP サービスを使用する外部システムを表します。この例では、「​COM\_0009\_SOAP\_OUT​」という名前です。  
      
    ![retail-sap-s4hana-setup-guide-01.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-01.png)
2. \[Business System (ビジネスシステム)\] の名前には、\[System ID (システム ID)\] と同じ名前を使用します。
3. \[Host Name (ホスト名)\] 項目に、Cloudhub にデプロイされた Mule アプリケーションのホスト名を入力します (ホスト名がまだない場合は、モック URL を入力し、後で変更できます)。  
      
    ![retail-sap-s4hana-setup-guide-02.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-02.png)
4. アウトバウンドシナリオで商品情報を送信する Cloud Hub アプリケーションに接続するために使用されるユーザーを作成します (これは、Mule アプリケーションがユーザーを検証しない場合でも必要です。アウトバウンドにはユーザーが使用されています)。  
      
    ![retail-sap-s4hana-setup-guide-03.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-03.png)
5. **\[Communication Arrangement (通信契約)\]**​ Fiori アプリケーションを使用して、新しい通信契約を作成します。  
      
    ![retail-sap-s4hana-setup-guide-04.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-04.png)
6. 新しい​**通信契約**​を作成し、通信シナリオ「​SAP\_COM\_0009​」を選択して、契約の特定の名前「​SAP\_COM\_0009\_SOAP​」を定義します。
7. **\[Communication System (通信システム)\]**​ 項目で、前のステップで作成した通信システムを選択します。  
      
    ![retail-sap-s4hana-setup-guide-05.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-05.png)
8. アウトバウンド通信で、以前に作成したユーザーを選択し、​**\[Product Master - Replicate from SAP S/4HANA Cloud to Client (製品マスター - SAP S/4HANA Cloud からクライアントへの複製)\]**​ を設定し、次の設定を含めます。必ずパス (​`/sap/bc/srt/scs/sap/productmdmbulkreplicaterequest`​) をメモしてください。このパスは Mule アプリケーション SOAP エンドポイントの設定に使用します。
    
    - \[Service Status (サービスの状況)\] を ​**\[Active (アクティブ)\]**​ に設定
    - Replication Model (複製モデル) (任意の名前)
    - Replication Mode (複製モデル) = I (初期化)
    - Output Mode (出力モード) = D (直接)。  
          
        ![retail-sap-s4hana-setup-guide-06.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-06.png)  
          
        ![retail-sap-s4hana-setup-guide-07.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-07.png)  
          
        ![retail-sap-s4hana-setup-guide-08.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-08.png)
9. 保存します。S/4HANA Cloud 側のすべての設定が完了すると、S/4HANA Cloud SOAP Connector にインポートするメタデータを含む WSDL を Mule アプリケーションにダウンロードできるようになります。

## [](#mule-アプリケーションでの設定)Mule アプリケーションでの設定

次の例は、MuleSoft の SAP S/4HANA SOAP Connector の Outbound Message Listener 操作を使用して、Mule アプリケーションを作成する方法を説明しています。

1. Mule プロジェクトを作成し、Exchange から Mule パレットに適切なコネクタを追加します。  
      
    ![retail-sap-s4hana-setup-guide-09.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-09.png)
2. **\[Outbound Message Listener\]**​ をキャンバスに追加して設定します。  
      
    ![retail-sap-s4hana-setup-guide-10.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-10.png)
3. S/4HANA Cloud からダウンロードした WSDL に対応する WSDL パスを追加し、HTTP リスナー設定を作成します。  
      
    ![retail-sap-s4hana-setup-guide-11.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-11.png)  
      
    ![retail-sap-s4hana-setup-guide-12.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-12.png)  
      
    _\*注意\*​: Mule アプリケーションでは認証を使用していないため、\[Trust Store Configuration (トラストストア設定)\] には \[Insecure (非セキュア)\] オプションを使用しています。キーストア設定には、HTTPS 通信に必須のテストキーストアを使用しています。_​  
      
    ![retail-sap-s4hana-setup-guide-13.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-13.png)
4. コネクタが SAP から受信すると予想されるメッセージ種別を選択します (コネクタは、設定した WSDL からメタデータを読み取ります)。  
      
    ![retail-sap-s4hana-setup-guide-14.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-14.png)
5. サービス呼び出しの結果が OK の場合に S/4HANA Cloud が送信するのと同じ状況を送信するため、\[Responses (応答)\] タブで \[Status Code (状況コード)\] に「202」、と \[Reason phrase (理由を示す語句)\] に「Accepted」 (受け入れ) を使用します。応答としてペイロードは返されず、状況コードと理由を示す語句のみが返されます。  
      
    ![retail-sap-s4hana-setup-guide-15.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-15.png)
6. **Logger**​ コンポーネントを使用して、インバウンド XML ペイロードをログに記録します。  
      
    ![retail-sap-s4hana-setup-guide-16.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-16.png)  
      
    _Mule フローは次のようになります。_​  
      
    ![retail-sap-s4hana-setup-guide-17.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-17.png)
7. CloudHub にアプリケーションをデプロイします。これで、シナリオをテストする準備ができました。

## [](#シナリオのテスト)シナリオのテスト

シナリオをテストする手順は、次のとおりです。

1. 以下を作成します。S/4HANA Cloud の対応する Fiori アプリケーションで素材を作成するだけです。  
      
    ![retail-sap-s4hana-setup-guide-18.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-18.png)  
      
    ![retail-sap-s4hana-setup-guide-19.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-19.png)  
      
    ![retail-sap-s4hana-setup-guide-20.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-20.png)  
      
    ![retail-sap-s4hana-setup-guide-21.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-21.png)  
      
    _新しい素材を保存すると、S/4HANA Cloud に次の確認が表示されます。_​  
      
    ![retail-sap-s4hana-setup-guide-22.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-22.png)  
      
    _Cloudhub の Runtime Manager の Mule アプリケーションで受信された XML メッセージを次に示します。_​  
      
    ![retail-sap-s4hana-setup-guide-23.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-23.png)
2. \[Message Dashboard (メッセージダッシュボード)\] Fiori アプリケーションで、送信されたメッセージを確認します。  
      
    ![retail-sap-s4hana-setup-guide-24.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-24.png)
3. 日付を選択します。  
      
    ![retail-sap-s4hana-setup-guide-25.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-25.png)
4. **\[CMD:Product Integration - /CMDPR → Product Replication to Client via Service - ​PRDREQ\_OUT​/00001 namespace (CMD: 製品インテグレーション - /CMDPR → サービスを介したクライアントへの製品の複製 - PRDREQ\_OUT/00001 名前空間)\]**​ で検索します。  
      
    ![retail-sap-s4hana-setup-guide-26.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-26.png)  
      
    ![retail-sap-s4hana-setup-guide-27.png](https://www.mulesoft.com/ext/solutions/images/retail-sap-s4hana-setup-guide-27.png)

## [](#s4hana-カスタマイズガイド)S/4HANA カスタマイズガイド

顧客と注文の両方の同期のユースケースをエンドツーエンドで機能させるために作成する必要がある、カスタム項目に関する指標を次に示します。

ユースケースに対応するオブジェクトに次の新しい項目を作成します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Salesforce オブジェクト</th>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">長さ</th>
<th class="tableblock halign-left valign-top">一意</th>
<th class="tableblock halign-left valign-top">ExternalId</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BusinessPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_MPARTYROLEID​_bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_MORDERID_SDH</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_U​nvProductId_PRD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
</tbody>
</table>

SAP S/4HANA から Salesforce Consumer Goods Cloud への顧客と商品の両方の同期のために作成する必要がある、カスタム項目に関する指標を次に示します。

アプリケーションのカスタム項目を使用して、次の項目を作成します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">SAP 項目名</th>
<th class="tableblock halign-left valign-top">表示ラベル</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">長さ</th>
<th class="tableblock halign-left valign-top">SAP ビジネスコンテキスト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​arent​ID_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parent ID (親 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Business Partner (マスターデータ: ビジネスパートナー)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_A​ccouTemp_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account template (アカウントテンプレート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Business Partner (マスターデータ: ビジネスパートナー)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_KAM_P​rod_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">KAM Products (KAM 商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_C​omp_Prod_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Competitive Product (競合商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Checkbox (チェックボックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​rod_Temp_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product template (商品テンプレート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​rod_Code_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product code (商品コード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 Master Data: Product General (マスターデータ: 商品全般)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_S​hrt_PCode_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Short Product Code (短い商品コード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_S​ell_Code_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sell in Code (コードで販売)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_A​sset_Temp_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Asset Template (アセットテンプレート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​ackSize_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pack Size (パックサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Decimal (10 進数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​ackSizeUn_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pack Size Unit (パックサイズ単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​rodForm_RTL Product Form</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_C​ategory_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Category (カテゴリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_S​ubCategor_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SubCategory</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_B​rand_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Brand (ブランド)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_F​lavor_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flavor (フレーバー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​ackage_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Package (パッケージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​rod_Desc​1_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description 1 (説明 1)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​rod_Desc​2_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description 2 (説明 2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_D​lvValFrom_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delivery Valid From (配送有効期間開始日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_F​ieldValFr_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Field Valid From (項目有効期間開始日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_KAMV​alFrom_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">KAM Valid From (KAM 有効期間開始日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_N​ewItmVld​F_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New Item Valid From (新規項目有効期間開始日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_F​undValiFr_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fund Valid From (資金有効期間開始日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_D​lvValThru_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delivery Valid Thru (配送有効期間終了日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_F​ieldValTh_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Field Valid Thru (項目有効期間終了日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_KAMV​alThru_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">KAM Valid Thru (KAM 有効期間終了日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_N​ewItmVld​T_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New Item Valid Thru (新規項目有効期間終了日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_F​undValiTh_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fund Valid Thru (資金有効期間終了日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_M​anItemNmb_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Manufacturer Item Number (メーカー品目番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_E​stimValue_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Estimated Value (推定値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_P​owSuppCon_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Power Supply Connected (電源接続済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Checkbox (チェックボックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_H​ierarch​ID_RTL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hierarchy Identifier (階層識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コードリスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Master Data: Product General (マスターデータ: 商品全般)</p></td>
</tr>
</tbody>
</table>

YY1\_SME\_H​ierarch​ID\_RTL​ データ型はコードリストであるため、使用できる値は次のとおりです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コード値</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CA</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Category (カテゴリ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SubCategory (サブカテゴリ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Brand (ブランド)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flavor (フレーバー)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
</tr>
</tbody>
</table>

各項目の \[UIs and Reports (UI とレポート)\] セクションで、対応する UI アプリケーション (ビジネスパートナーまたは商品の基本データ) と \[OData extension model (OData 拡張モデル)\] オプションを有効にして、パブリッシュします。

各アプリケーションに項目を追加するには、プロファイルから \[Adapt UI (UI を適応)\] オプションを使用します。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/consumer-goods/4.0/prerequisites)
- [MuleSoft Accelerator for Consumer Goods](https://docs.mulesoft.com/jp/consumer-goods/4.0/)