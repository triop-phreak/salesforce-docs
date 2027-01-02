---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 52830b5bdc0313104b5747b8067dac3dae47b55647e30cd926f0d575fc7d6c64
title: 競合やマージの不整合の解決
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/resolve-conflicts.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/resolve-conflicts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8a5abed5df777c945b9eb60d066a2bf07e3e3b21c8dc54d6aad8bd9ed2de6f5
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# 競合やマージの不整合の解決

統合スキーマにオブジェクト種別を追加するときに、マージの競合またはマージの不整合を解決する必要があります。

## [](#オブジェクト種別間の競合を解決する)オブジェクト種別間の競合を解決する

統合スキーマに種別を追加するときに、追加する種別のすべてが統合スキーマの既存の種別と競合しないようにする必要があります。

統合スキーマ内にすでに存在する種別名を持つ API スキーマを追加すると、Anypoint DataGraph でエラーが発生します。続行する前に、このエラーを解決する必要があります。

この特定の種別を統合スキーマに追加する必要がない場合は、項目を非表示にすることを選択できます。

この競合する種別を統合スキーマに追加する場合は、次のいずれかを行う必要があります。

- 種別またはクエリメソッドを非表示にする  
    詳細は、「[Anypoint DataGraph でのスキーマ要素の表示](https://docs.mulesoft.com/jp/datagraph/manage-elements-visibility)」を参照してください。
- 種別の名前を変更して名前の競合を回避する  
    詳細は、「[スキーマ要素の名前の編集](https://docs.mulesoft.com/jp/datagraph/edit-elements-names)」を参照してください。
- 新しい種別を同じ名前の既存の種別とマージする  
    詳細は、「[Anypoint DataGraph でのオブジェクト種別のマージのしくみ](https://docs.mulesoft.com/jp/datagraph/merge-types)」を参照してください。

## [](#マージの不整合を解決する)マージの不整合を解決する

マージする前に、オブジェクト種別および項目間の不整合やその他の問題を解決します。問題の例を示すリストを次に示します。

- 両方の種別で表示設定が同じでない場合、マージ後に共通項目の表示設定は変更できない。
    
    共通項目を含む 2 つのオブジェクト種別をマージし、共通項目が ObjectType1 で非表示になっており、ObjectType2 で表示されている場合、マージ後に共通項目の表示設定を変更することはできません。代わりに、オブジェクト種別を分割し、項目設定を変更して、それらを再度マージする必要があります。
- 対象種別が最新でない場合、オブジェクト種別はマージできない。
    
    別のユーザーが統合スキーマを更新しているときに、オブジェクト種別を統合スキーマ内のオブジェクト種別とマージしようとすると、マージは失敗し、DataGraph で変更が適用されません。マージをキャンセルし、統合スキーマのローカルバージョンを更新して、マージをやり直す必要があります。
- マージ後、種別の残りの項目のみの表示設定は変更できない。
    
    それぞれが 2 つの一意の表示項目を持つ 2 つのオブジェクト種別 (ObjectType1 には FieldA と FieldB が含まれ、ObjectType2 には FieldC と FieldD が含まれる) をマージする場合、FieldA を非表示にしてからオブジェクト種別をマージすると、FieldB は ObjectType1 で唯一の表示項目になるため、マージされたままだと FieldB の表示設定は変更できません。代わりに、マージを分割または元に戻し、項目設定を変更して、再度マージする必要があります。
- 重複する名前があるオブジェクト種別を非表示にすると、競合が発生する。
    
    統合スキーマまたは同じスキーマ内の別のオブジェクト種別と同じ名前の非表示のオブジェクト種別がローカル API スキーマにある場合、そのオブジェクト種別を非表示にすると、競合が発生します。オブジェクト種別の名前を変更するか、再表示してから同じ名前のオブジェクト種別とマージする必要があります。
- マージした種別を非表示にすると、マージが取り消される。
    
    統合スキーマのオブジェクト種別をマージしてから、参加している種別のいずれかを非表示にすると、オブジェクト種別はマージされなくなります。非表示のオブジェクト種別を表示して、再度マージする必要があります。

## [](#関連リソース)関連リソース

- [API スキーマ生成時に発生する可能性があるエラー](https://docs.mulesoft.com/jp/datagraph/troubleshoot-schemas-queries)
- [統合スキーマに追加するために API スキーマを編集](https://docs.mulesoft.com/jp/datagraph/edit-schema)