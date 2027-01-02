---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 701dfee0eab9afe8543f4e64ce8319e041adfb11e254d3472e5ebb63e5d32883
title: システムプロパティ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/mule-app-properties-system.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/mule-app-properties-system
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ff945f3c0467fbd29e688dfb3d2a40385508e30781844d9f378fa770bf21eb0d
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# システムプロパティ

システムプロパティを使用して、Mule アプリケーションのコネクタまたはコンポーネントが使用するプロパティプレースホルダー値を指定または上書きできます。MuleSoft では、アプリケーションを新しい環境にデプロイして Mule アプリケーション用の設定プロパティファイルの値を上書きする必要がある場合には、この方法をお勧めします。

システムプロパティは以下の方法で管理できます。

- Anypoint Studio のプロジェクトの \[Run Configurations (設定を実行)\] ウィンドウから。
- スタンドアロン Mule インスタンスのコマンドラインから。

## [](#anypoint-studio-でシステムプロパティを設定する)Anypoint Studio でシステムプロパティを設定する

Studio の Package Explorer からプロジェクトを起動するときにプロパティを追加できます。

1. Package Explorer で Mule アプリケーション用のプロジェクトを右クリックします。
2. **\[Run As (別のユーザーとして実行)\]**​ > ​**\[Run Configurations (設定を実行)\]**​ をクリックします。
3. **\[Arguments (引数)\]**​ タブを選択します。
4. 引数を ​**\[VM Arguments (VM 引数)\]**​ 項目に追加し、プロパティ名の先頭に ​`-D`​ を追加します。
    
    ![Anypoint Studio の JVM 引数の設定が表示されている \[Arguments (引数)\] タブ](_images/arguments-tab.png)
    
    Studio からアプリケーションをデプロイする場合、プロパティプレースホルダーの新しい値がそのプレースホルダーについて設定された他の値よりも優先されます。
    
    ```xml
    <logger message="${propertyFromJVMArg}" doc:name="System Property Set in Studio through JVM args"/>
    ```

## [](#set-properties)オンプレミスデプロイメント用にシステムプロパティを設定する

オンプレミス Mule インスタンス用に、コマンドラインからシステムプロパティを設定および変更することも、​`wrapper.conf`​ ファイルで定義することもできます。

### [](#mule-を開始するときにシステムプロパティを設定する)Mule を開始するときにシステムプロパティを設定する

`-M-Dmule.<variable-name>=<value>`​ を ​`mule`​ または ​`mule start`​ コマンドに追加してシステムプロパティを設定します。  
`<variable-name>`​ を目的のプロパティ名に置き換えます。  
`<value>`​ をプロパティに定義する値に置き換えます。

次の例では、Mule を開始して異なる値で 2 つのプロパティを定義します。

$ mule start -M-Dmule.myEnv=prod -M-Dmule.myValue=1234

### [](#wrapper-conf-ファイルでシステムプロパティを設定する)wrapper.conf ファイルでシステムプロパティを設定する

`wrapper.java.additional.<n>`​ エントリを ​`${MULE_HOME}/conf`​ ディレクトリの ​`wrapper.conf`​ ファイルに追加して、プロパティ名の先頭に ​`-D`​ を追加します。

たとえば、Mule エンコードを設定するには、次の行をラッパー設定ファイルに追加します。

```none
wrapper.java.additional.999=-Dmule.encoding=ISO-8859-1
```

#### [](#システムプロパティの追加に関する考慮事項)システムプロパティの追加に関する考慮事項

- 新しいプロパティのエントリ番号が使用中でないことを確認します。
    
    設定ファイルに ​`wrapper.java.additional.<n>`​ エントリを追加する場合、必ず ​`<n>`​ の各インスタンスを未使用の新しい番号に変更してください。それ以外の番号にすると、Java はプロパティを正しく解析しません。
- インクルードファイル内のプロパティのシーケンス以外の値を使用します。
    
    インクルードファイルに ​`wrapper.java.additional.<n>`​ エントリを追加する場合は、高い ​`<n>`​ 値を設定して、プロパティの数値が標準シーケンス以外になるようにします。また、​`wrapper.ignore_sequence_gaps`​ プロパティが ​`true`​ に設定されていることを確認します。次に例を示します。
    
    ```none
    wrapper.java.additional.1900=-Dprop=value1
    wrapper.java.additional.1901=-DotherProp=value2
    wrapper.ignore_sequence_gaps=TRUE
    ```

## [](#関連情報)関連情報

- [Mule 設定プロパティ](https://docs.mulesoft.com/jp/mule-runtime/4.7/configuring-properties)