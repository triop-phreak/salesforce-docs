---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 809599651dda8b69f31c6fd199367e30e8b984608df6e1128fa3461071cf0eed
title: Einstein プロンプトの例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/example-einstein-prompts.md
canonical_url: https://docs.mulesoft.com/jp/idp/example-einstein-prompts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d47fe4aaf3d850efecb5aceb6da470f94dbd87b4a8f8ba3ff003936a29f8f5d
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# Einstein プロンプトの例

いくつかのユースケースと、各状況の Einstein プロンプトの例を次に示します。これらのプロンプトは、各テスト中に使用されるサンプルデータに基づいており、カスタムドキュメントを分析および形成するプロンプトの作成に関するインサイトを提供します。

これらの例は、開始点として使用したり、各自のドキュメントに対してテストしたり、想定される結果を得るまで変更したりできます。

## [](#米国の運転免許証の詳細の抽出)米国の運転免許証の詳細の抽出

次の Einstein プロンプトは、運転免許証 ID ドキュメントのデータを抽出し、情報を JSON 形式で出力します。

- ドキュメントの例
    
    ![50%](/mulesoft/current/ja-jp/idp/_images/driver-license-example.png)
- プロンプトの例
    
    ```none
    Identify key elements from the specified document and return them in JSON format.
    Do not create new information, provide answers only from the text provided. The JSON format is as follows:
    
    {
        "id_data": {
            "doc_number":<replace with value found for License ID or document ID>,
            "first_name": <replace with the first name of the person in the text>,
            "last_name": <replace with the last name of the person in the text>,
            "issue_date": <replace with the date of issue of this document>,
            "dob": <replace with date of birth found in the text also represented as dob>,
            "exp_date": <replace with expiration date, sometimes written as EXP>,
            "state_region": <replace with state or region where this document was issued>,
            "height": <replace with height specified if not found, say "not found">,
            "class": <replace with vehicle classification if found">,
            "eye_color": <replace with eye color if found">,
            "sex": <sex as specified>,
            "weight": <replace with the weight found>,
            "restrictions":<replace with any restrictions listed in the document>,
            "address": {
                "street": <replace with the street line of the address including any apartment numbers>,
                "city":<replace with the city in the address found>,
                "state": <replace with the state found in the address>,
                "zip": <replace with the zipcode found in the address>
            }
        }
    }
    ```
- 出力
    
    {
      "id\_data": {
        "doc\_number": "12345678",
        "first\_name": "The Genius",
        "last\_name": "Einstein",
        "issue\_date": "10/30/2024",
        "dob": "03/14/1879",
        "exp\_date": "10/31/2031",
        "state\_region": "California",
        "height": "5'5\\"",
        "class": "D",
        "eye\_color": "BROWN",
        "sex": "M",
        "weight": "150 lb",
        "restrictions": "None",
        "address": {
          "street": "707 South Oakland Avenue",
          "city": "Pasadena",
          "state": "CA",
          "zip": "91106"
        }
      }
    }

## [](#複数ページのドキュメントの分類)複数ページのドキュメントの分類

この例のソースドキュメントは、複数のエントリがあるタイムシート概要ドキュメントが含まれる、複数ページの PDF です。目標は、各ページの個人の名前を識別してコンテンツを分類することです。この場合、次のプロンプトで個人の名前と対応するページ番号が含まれる JSON 形式のリストが返されます。

- ドキュメントの例
    
    ![50%](/mulesoft/current/ja-jp/idp/_images/timesheet-examples.png)
- プロンプトの例
    
    ```none
    Classify each page of the following timesheet summary as a unique document type and also identify whether the page continues from the previous document type or it is a new one.
    Summarize all the employee's names in the timesheet summary document and the pages where their timesheet entry is found.
    Structure the output as a JSON where the employee name is the key and the page number is the value.
    ```
- 出力
    
    {
        "Jane Almeida": 1,
        "Charles Montes": 2,
        "Albert Vignoli": 3,
        "Max the Mule": 4
    }

## [](#手書きの値が含まれるフォームデータのキー値ペアとしての抽出)手書きの値が含まれるフォームデータのキー/値ペアとしての抽出

次の例は、診断書を分析してキー/値ペアとして抽出し、抽出中に筆跡を考慮するプロンプトです。

- ドキュメントの例
    
    ![50%](/mulesoft/current/ja-jp/idp/_images/medical-license-handwriting-example.png)
- プロンプトの例
    
    ```none
    Analyze this form for a medical leave and extract its values. Don't extract document's title.
    Present the data as key-value pairs in a JSON formatted response.
    
    If you find a date, format it as YYYY/MM/DD.
    If you find a list of handwritten symptoms, return them as an array and label them "Reason for Absence".
    
    Do not create any facts of information, interpret only the information in the document.
    
    An example output JSON is:
    
        "Patient_Name": {
            "value": "Paul Grant"
        }
    ```
- 出力

{
    "Patient\_Name": {
      "value": "Paul Grant"
    },
    "Date\_of\_Birth": {
      "value": "1988/11/02"
    },
    "Case\_Number": {
      "value": "12345678"
    },
    "1st\_Diagnosed\_Date": {
      "value": "2021/04/12"
    },
    "Last\_Office\_Visit": {
      "value": "2024/09/01"
    },
    "1st\_Exam\_Date\_for\_this\_Condition": {
      "value": "2021/01/23"
    },
    "Next\_Office\_Visit": {
      "value": "2024/10/23"
    },
    "Reason\_for\_Absence": {
      "value": \[
        "Unable to complete the TPS reports on Saturday",
        "Hyperventilation during the session"
      \]
    }
}

## [](#関連情報)関連情報

- [事前作成済みのスキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/creating-document-actions)
- [Einstein を使用したデータ抽出の強化](https://docs.mulesoft.com/jp/idp/enhancing-data-extraction-with-einstein)