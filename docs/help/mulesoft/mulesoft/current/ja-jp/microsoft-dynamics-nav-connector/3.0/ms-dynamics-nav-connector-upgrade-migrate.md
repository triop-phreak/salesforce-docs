---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc9fc8f30027b15217ecd889166b4a92497d7ef6252cbedacba4221507c6c1ec
title: Microsoft Dynamics NAV Connector のバージョン 3.0 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 73745932b22deca9da7e8528c3d8430e03c6a5a84b4213d386e4453af1940f18
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics NAV Connector
release: "3.0"
latest: true
---
# Microsoft Dynamics NAV Connector のバージョン 3.0 へのアップグレードおよび移行

Microsoft Dynamics NAV Connector 用 Anypoint Connector をバージョン 3.x にアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

CloudHub 2.0 で Microsoft Dynamics NAV Connector をサポートするには、クライアントは Plain Old Java Objects (POJO) を使用する代わりに未加工の XML 形式で SOAP 要求を提供する必要があります。

次の手順に従って、SOAP 要求を未加工の XML 形式で送受信します。

1. Mule 4.6.6 以降などの前提条件があることを確認し、WSDL ファイルを取得します。
2. Microsoft Dynamics NAV SOAP 操作を使用するすべての Mule フローを特定します。
3. リクエストボディでは、コンテンツタイプを ​`application/xml`​ に更新し、SOAP 要求を POJO を使用せずに未加工の XML 形式で提供します。
    
    ![Page Operation の設定](/mulesoft/current/ja-jp/microsoft-dynamics-nav-connector/3.0/_images/ms-dynamics-nav-page-config.png)
    
    SOAP 要求を直接送信するための XML:
    
    ```xml
    <item:Read xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:item="urn:microsoft-dynamics-schemas/page/item_card">
          <item:No>1000</item:No>
       </item:Read>
    ```
    
    ![Page Operation の Transform message](/mulesoft/current/ja-jp/microsoft-dynamics-nav-connector/3.0/_images/ms-dynamics-nav-page-output.png)
    
    DataWeave 変換メソッドを使用して JSON を XML ペイロードに変換するための XML:
    
    ```xml
    <ee:transform doc:name="Transform Message" doc:id="52c376d8-70de-44b3-b388-4837f0790795">
           <ee:message>
               <ee:set-payload><![CDATA[%dw 2.0
       output application/xml
       ---
       {
           Read @("xmlns": "urn:microsoft-dynamics-schemas/page/item_card"): {
               No: 1000
           }
       }]]></ee:set-payload>
           </ee:message>
       </ee:transform>
    ```
4. レスポンスボディでは、SOAP 応答を未加工の XML 形式で受信するため、その応答を必要に応じて処理する必要があります。
    
    SOAP 応答 の XML:
    
    ```xml
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:item="urn:microsoft-dynamics-schemas/page/item_card">
       <soapenv:Header/>
       <soapenv:Body>
          <item:Read_Result>
             <item:Item>
                <item:No>Returned_1000</item:No>
                <item:Description>Returned_Awesome_Product</item:Description>
                <item:UnitPrice>100.00</item:UnitPrice>
             </item:Item>
          </item:Read_Result>
       </soapenv:Body>
    </soapenv:Envelope>
    ```
    
    DataWeave メソッドを使用して XML ペイロードを変換するための XML:
    
    ```xml
    <ee:transform doc:name="Transform Response">
        <ee:message>
            <ee:set-payload><![CDATA[%dw 2.0
    output application/java
    ns soapenv http://schemas.xmlsoap.org/soap/envelope/
    ns item urn:microsoft-dynamics-schemas/page/item_card
    ---
    payload.soapenv#Envelope.soapenv#Body.item#Read_Result.item#Item
    ]]></ee:set-payload>
        </ee:message>
    </ee:transform>
    ```

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`dynamics nav`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Microsoft Dynamics NAV\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで Microsoft Dynamics NAV Connector の連動関係のバージョンが ​`3.0.0`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターのキャッシュおよびメタデータのキャッシュで問題がある場合、Anypoint Studio の再起動をお試しください。

### [](#アップグレードの復元)アップグレードの復元

前のバージョンの Microsoft Dynamics NAV Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ で ​`ms-dynamics-nav-connector`​ 連動関係バージョン ​`3.0.0`​ を前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ を更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Microsoft Dynamics NAV Connector リファレンス](https://docs.mulesoft.com/jp/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)