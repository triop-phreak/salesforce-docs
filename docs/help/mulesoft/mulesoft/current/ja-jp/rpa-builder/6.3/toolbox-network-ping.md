---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d49a795cdf7cc523dcbe3f9f69eee36b8af4db065ae102b76ed4cacce6f16d7
title: Ping
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-network-ping.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-network-ping
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0e20f645925ce7d3028cb6d84e37ed34683ef4918aa3aec2a1e1e3eff4e968b4
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Ping

この​_アクションステップ_​を使用して、コンピューターまたはネットワークデバイスに ping を送信します。 _Ping_​ は、測定​_ワークフロー_​の開始時にネットワーク上で特定のマシンが使用可能かどうかを確認するのに役立ちます。使用可能でない場合、測定を続行することに意味がない可能性があります。測定された応答時間では、​_測定ポイント_​が提供されます。

_Ping_​ アクションステップでは IPv4 のみがサポートされます。

## [](#プロパティ)プロパティ

**Invert Logic (ロジックを反転)**​ 意図的に宛先ホストに到達できないようにする必要があり、これをテストする場合、この機能を使用して、​_Ping_​ ​_アクションステップ_​のロジックを反転できます。このチェックボックスがオンの場合、失敗した ping が正しい結果とみなされます。

**Show message box (メッセージボックスを表示)**​ 測定された応答時間を含むメッセージボックスを ​_Ping_​ アクションの終了後に表示するかどうかを定義します。

**Average over (平均)**​ 複数の ​_Ping_​ を使用して応答時間を評価する場合、テキスト項目の値を編集して、送信する ​_Ping_​ の数を変更できます。結果の応答時間は、すべての試行の平均として計算されます。このいずれかの試行に失敗した場合、​_Ping_​ はエラーになり、タイマーは使用できなくなります。

**Destination Host (宛先ホスト)**​ ping するマシンの IP またはホスト名を入力します。

**ICMP Packet size (ICMP パケットサイズ)**​ ​_Ping_​ で使用するデータパッケージのサイズを定義します。

高い値では、多くのネットワークトラフィックが作成される場合があります。!

**ICMP Retries (ICMP 再試行数)**​ 1 回の ​_Ping_​ が設定済みの ICMP タイムアウトを超えて失敗した場合に 1 回の ​_Ping_​ を繰り返す回数。

**ICMP Timeout (ICMP タイムアウト)**​ 宛先ホストからの応答を取得する ​_Ping_​ の試行を停止するまでの時間を定義します。

**Ping delay \[ms\] (Ping 遅延 \[ミリ秒\])**​ ​_Ping_​ を再試行するまで一時停止時間。

**Ping Threshold \[ms\] (Ping しきい値 \[ミリ秒\])**​ 許容される、​_Ping_​ 応答の期間を定義します。応答がこの期間を超えた場合、​_Ping_​ は失敗したとみなされます。これは、​_\[Invert Logic (ロジックを反転)\]_​ がオフになっている場合のみ機能します。​_\[Error handling (エラー処理)\]_​ が ​_\[Normal (通常)\]_​ に設定されている場合、失敗した ​_Ping_​ によってエラー処理がトリガーされます。

**Record Timer (レコードタイマー)**​ アクティブ化されている場合、​_Ping_​ 応答時間が ​_Timer_​ や ​_Stopwatch_​ のように記録されるため、RPA Manager のレポートに反映されます。

**Timer Mode (タイマーモード)**​ \[Record Timer (レコードタイマー)\] が有効になっていて、​_Ping_​ がループで使用されている場合、タイマー値を計算するための次のモードがあります。

- **Last (最後)**​ 測定された最後の時間が保存されます。
- **Average (平均)**​ スクリプトでは、測定されたすべての時間の平均が計算されて保存されます。
- **Min (最小)**​ 測定された最短の時間が保存されます。
- **Max (最大)**​ 測定された最長の時間が保存されます。

## [](#インバウンド変数)インバウンド変数

_Ping_​ が​_制御ブロック_​の ​_\[File Controlled Loop\]_​ 内にある場合、​**サフィックス**​を使用できます。これで、各ループ中にサフィックスが ​_Ping_​ の名前に追加されます。各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

**Destination Host (宛先ホスト)**​ ping するマシンの IP またはホスト名を入力します。

**ICMP Retries (ICMP 再試行数)**​ 1 回の ​_Ping_​ が設定済みの ICMP タイムアウトを超えて失敗した場合に 1 回の ​_Ping_​ を繰り返す回数。

**ICMP Timeout (ICMP タイムアウト)**​ 宛先ホストからの応答を取得する ​_Ping_​ の試行を停止するまでの時間を定義します。

**ICMP Packet size (ICMP パケットサイズ)**​ ​_Ping_​ で使用するデータパッケージのサイズを定義します。

**Average over (平均)**​ 複数の ​_Ping_​ を使用して応答時間を評価する場合、テキスト項目の値を編集して、送信する ​_Ping_​ の数を変更できます。結果の応答時間は、すべての試行の平均として計算されます。このいずれかの試行に失敗した場合、​_Ping_​ はエラーになり、タイマーは使用できなくなります。

**Ping Delay (Ping 遅延)**​ ​_Ping_​ を再試行するまでの一時停止時間。

**Ping Threshold (Ping しきい値)**​ 許容される、​_Ping_​ 応答の期間を定義します。応答がこの期間を超えた場合、​_Ping_​ は失敗したとみなされます。これは、​_\[Invert Logic (ロジックを反転)\]_​ がオフになっている場合のみ機能します。​_\[Error handling (エラー処理)\]_​ が ​_\[Normal (通常)\]_​ に設定されている場合、失敗した ​_Ping_​ によってエラー処理がトリガーされます。

## [](#アウトバウンド変数)アウトバウンド変数

**\[Time (時間)\]**​ では、測定時間が提供されます。

## [](#ウィザード)ウィザード

[プロパティ](#プロパティ)​を参照してください。