---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e46d39fecfdfc7fb8892ef738008931158a1353a3755f00477d82fd32c1ebac
title: Execution Mode の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/scripting-module/latest/scripting-execution-mode.md
canonical_url: https://docs.mulesoft.com/jp/scripting-module/latest/scripting-execution-mode
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14dfeae2d4c88854c5228d9e960c7a76e2570a52f67a5b69d15628831b7668a9
description: MuleSoft Documentation Site
products:
  - Scripting Module
release: "2.1"
latest: true
---
# Execution Mode の使用

Scripting Module の ​**\[Execution Mode (実行モード)\]**​ 項目を使用してスクリプトを自動的にコンパイルするか強制的に解釈するかを判断します。

次のモードの項目を設定します。

- **AUTO**​  
    コンパイルが可能で初期化中に正常に行われる場合は、スクリプトのコンパイル済みバージョンが使用されます。このモードでは、解釈済みの実行に切り替える必要があるかどうかを判断するためにスクリプトのコンテンツの動的分析が実行されません。たとえば、スクリプトに動的にする必要があるハードコードされたパラメーターまたはローカル値が含まれている場合、​`AUTO`​ モードではこの状況が検出されず、コンパイルを選択する場合があるため、結果としてこれらの値が失われます。
    
    そのため、​`AUTO`​ モードはコンパイル中に失われる場合があるローカル変数への重大な連動関係がない場合のみ適しています。
- **INTERPRETED**​  
    変数の保持に関連する問題が回避されます。
    
    `INTERPRETED`​ モードを使用すると、パフォーマンスが低下する場合があります。これは、スクリプトが 1 回だけコンパイルされるのではなく、実行ごとに解釈されるためです。このモードは本質的に効率が良くないため、パラメーターを明示的に受信するためにスクリプトを変更するのが適切でない場合に適しています。

次の XML 例では、​**\[Execution Mode (実行モード)\]**​ 項目 (​`executionMode`​) の設定を示しています。

```xml
<mule ...>
	<flow name="conn-flow" >
		<scripting:execute
engine="jruby" executionMode="INTERPRETED">
               <scripting:code>
				...
</scripting:code>
                ...
            </scripting:execute>

	</flow>
</mule>
```

## [](#関連情報)関連情報

- [Scripting Module - 例](https://docs.mulesoft.com/jp/scripting-module/latest/scripting-module-examples)