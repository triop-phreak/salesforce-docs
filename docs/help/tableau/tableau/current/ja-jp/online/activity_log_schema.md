---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed62b0064f618f3333930acc156119dcd17b93c37ff9249e4ec73bd46407562d
title: アクティビティ ログのサイト イベント タイプのリファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/activity_log_schema.md
canonical_url: https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb7420c4d709b218199bb01581d7de698af386723aed9795f75a6aa7a4b471f1
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログのサイト イベント タイプのリファレンス

このトピックでは、アクティビティ ログのサイト イベント タイプと属性について説明します。テナント イベントの詳細については、「[アクティビティ ログのテナント イベント タイプのリファレンス](https://help.tableau.com/current/online/ja-jp/activity_log_tenant_schema.htm)」を参照してください。

## イベント タイプの詳細

次のコンテンツでは、アクティビティ ログのサイト イベント タイプについて説明します。右側にあるアルファベット順に並べられたイベント タイプのリストを使用するか、**Ctrl/cmd-F** を使用して、目的のキーワードに直接移動します。

**注:** イベントのタイムスタンプは ISO 8601 UTC 形式で記録されます。

## 共通の属性

次の表には、アクティビティ ログのすべてのサイト イベントに共通の属性が含まれています。イベント固有の属性については、このトピックの個々のイベント表を確認してください。

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 10%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>属性名</th>
                            <th>タイプ</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td>actorUserId</td>
                            <td>整数</td>
                            <td>イベントを開始するアクションを実行したユーザーの ID</td>
                        </tr>
                        <tr>
                            <td>actorUserLuid</td>
                            <td>文字列</td>
                            <td>イベントを開始するアクションを実行したユーザーの LUID</td>
                        </tr>
                        <tr>
                            <td>eventOutcome</td>
                            <td>文字列</td>
                            <td>操作の最終結果を表します。表示される値は次のとおりです。<ul><li><b>success:</b> 試行された操作が正常に完了しました。</li><li><b>unauthorized:</b> 操作を開始するユーザーに、実行権限が付与されていません。</li><li><b>client_error:</b> クライアント/呼び出し元に起因する理由によって、操作が失敗しました。例: 無効な API リクエスト パラメーター、クライアント接続のタイムアウト、スロットリング</li><li><b>internal_error:</b> 予期しない内部エラーによって、操作が失敗しました。</li></ul><p class="note"><b>注:</b> 現時点では、eventOutcome 属性はすべてのアクティビティ ログ イベントで使用されているわけではありません。ログイン イベントやアクセス イベントなど、サポートされていないイベントの場合、値は NULL になります。ログイン要求の成功または失敗を監査するには、<a href="#login-authentication">login_authentication</a> イベントと <code>status</code> 属性を使用します。</p></td>
                        </tr>
                        <tr>
                            <td>eventOutcomeReason</td>
                            <td>文字列</td>
                            <td>イベントの結果に関する追加の詳細を提供します</td>
                        </tr>
                        <tr>
                            <td>eventProcessedTime</td>
                            <td>文字列</td>
                            <td>イベントがアクティビティ ログで参照できるようになったときのタイムスタンプ。この属性は、2026 年 3 月の Hyperforce への移行後に書き込まれたイベントに適用されます。イベントが発生したときのタイムスタンプを確認するには、<code>eventTime</code> 属性を使用してください。</td>
                        </tr>
                        <tr>
                            <td>eventTime</td>
                            <td>文字列</td>
                            <td>イベントが発生したときのタイムスタンプ</td>
                        </tr>
                        <tr>
                            <td>initiatingUserId</td>
                            <td>整数</td>
                            <td>開始ユーザーの ID。通常、この値は <code>actorUserId</code> と同じですが、信頼できるチケットや擬装などの委任認証の場合にのみ異なります。擬装中は、この値はセッションを開始した管理ユーザーの ID です。セッションに開始ユーザーがいない場合、またはセッションが存在しない場合、<code>initiatingUserId</code> には <code>actorUserId</code> の値が使用されます。</td>
                        </tr>
                        <tr>
                            <td>initiatingUserLuid</td>
                            <td>文字列</td>
                            <td>開始ユーザーの LUID。擬装の場合、これは擬装を開始した管理ユーザーの LUID です。標準ログインの場合、この値は <code>actorUserLuid</code> と同じです。</td>
                        </tr>
                        <tr>
                            <td>licensingRoleName</td>
                            <td>文字列</td>
                            <td>イベント発生時のユーザーのライセンス発行ロールの名前</td>
                        </tr>
                        <tr>
                            <td>siteLuid</td>
                            <td>文字列</td>
                            <td>イベントが発生した Tableau サイトの LUID</td>
                        </tr>
                        <tr>
                            <td>siteRoleId</td>
                            <td>整数</td>
                            <td>ユーザーのサイト ロールID。値 0 = SiteAdministratorExplorer、1 = SupportUser、2 = ExplorerCanPublish、3 = Explorer、7 = Guest、8 = Unlicensed、9 = Viewer、10 = Creator、11 = SiteAdministratorCreator。</td>
                        </tr>
                        <tr>
                            <td>systemAdminLevel</td>
                            <td>整数</td>
                            <td>ユーザーがシステム管理者であるかどうかを示します。値が 10 = サイト管理者、0 = サイト管理者でない</td>
                        </tr>
                    </tbody>
                </table>

## add\_delete\_group\_to\_group\_set

`add_delete_group_to_group_set` イベントは、グループがグループ セットに追加されたとき、またはグループ セットから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupId</td><td>整数</td><td>グループの ID</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの LUID</td></tr><tr><td>groupSetId</td><td>整数</td><td>グループ セットの ID</td></tr><tr><td>groupSetLuid</td><td>文字列</td><td>グループ セットの LUID</td></tr><tr><td>groupSetOperation</td><td>文字列</td><td>グループ セットの操作: ユーザーをグループ セットに追加する、またはグループ セットから削除する</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## add\_delete\_user\_to\_group

`add_delete_user_to_group` イベントは、ユーザーがグループに追加、またはグループから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupId</td><td>整数</td><td>グループの ID</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの LUID</td></tr><tr><td>groupOperation</td><td>文字列</td><td>グループ操作: ユーザーをグループに追加またはグループから削除する</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>userId</td><td>整数</td><td>ユーザーの ID</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの LUID</td></tr></tbody></table>

## activity\_log\_settings\_change

`activity_log_settings_change` イベントは、管理者がアクティビティ ログの設定を変更したときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>errorCode</td><td>文字列</td><td>アクティビティ ログの設定を変更したときに生成されるエラー コード</td></tr><tr><td>newAwsAccountNumber</td><td>文字列</td><td>アクティビティ ログ イベントを受信する予定の新しい AWS アカウント番号</td></tr><tr><td>newKmsKeyArn</td><td>文字列</td><td>Amazon S3 バケットで使用するための AWS Key Management Service (KMS) シングル リージョン キー</td></tr><tr><td>newS3BucketName</td><td>文字列</td><td>アクティビティ ログ イベントを受信する新しい AWS S3 バケット</td></tr><tr><td>oldAwsAccountNumber</td><td>文字列</td><td>アクティビティ ログ イベントを受信していた以前の AWS アカウント番号</td></tr><tr><td>oldKmsKeyArn</td><td>文字列</td><td>Amazon S3 バケットで使用するための以前の AWS Key Management Service (KMS) シングル リージョン キー</td></tr><tr><td>oldS3BucketName</td><td>文字列</td><td>アクティビティ ログ イベントを受信していた以前の AWS S3 バケット</td></tr><tr><td>operationType</td><td>文字列</td><td>操作のタイプ。作成、更新、削除のいずれか。</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2024.3.0 など)。</td></tr></tbody></table>

## archive\_content

`archive_content` イベントは、ごみ箱を使用してサイトからコンテンツを完全に削除したときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>アーカイブされたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>アーカイブされたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>アーカイブされたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>アーカイブされたコンテンツのタイプ</td></tr><tr><td>isError</td><td>ブール</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## background\_jobs

`background_job` イベントは、バックグラウンド タスクとして実行されたジョブに関する情報をログに記録します。各ジョブに対して、開始時間、キューへの追加、開始時間、成功または失敗などのさまざまな状態を記録するイベントが作成されます。

**注:** このイベント タイプの部分的なデータのみを API で使用できます。完全なイベント ログを表示するには、\[アクティビティ ログ\] を設定して、ログ データを分析用に Amazon S3 バケットに送信します。詳細については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 10%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>属性名</th>
                                <th>タイプ</th>
                                <th>説明</th>
                            </tr>
                            <tr>
                                <td>args</td>
                                <td>文字列</td>
                                <td>ジョブの引数</td>
                            </tr>
                            <tr>
                                <td>duration</td>
                                <td>long</td>
                                <td>ジョブの期間</td>
                            </tr>
                            <tr>
                                <td>eventInitiatedTime</td>
                                <td>文字列</td>
                                <td>ジョブの開始時間</td>
                            </tr>
                            <tr>
                                <td>eventState</td>
                                <td>文字列</td>
                                <td>
                                    <p>ジョブの状態</p>
                                </td>
                            </tr>
                            <tr>
                                <td>isRunNow</td>
                                <td>ブール</td>
                                <td>
                                    <p>ジョブを手動で開始したか、サイトで [今すぐ実行] オプションをクリックしたか、REST API を使用して開始したか、またはスケジュールによってトリガーされたかを示します。</p>
                                    <p><b>注:</b> 2024 年 4 月以降、スケジュールによってトリガーされるジョブ (<code>False</code>) には、表にリストされているすべての属性のデータが含まれます。手動で開始されるジョブの属性 (<code>True</code>) は現在開発中であり、将来のリリースに含まれる予定です。</p>
                                </td>
                            </tr>
                            <tr>
                                <td>jobId</td>
                                <td>整数</td>
                                <td>ジョブの ID</td>
                            </tr>
                            <tr>
                                <td>jobLuid</td>
                                <td>文字列</td>
                                <td>ジョブの LUID</td>
                            </tr>
                            <tr>
                                <td>jobType</td>
                                <td>文字列</td>
                                <td>
                                    <p>イベントに関連付けられたバックグラウンド ジョブのタイプを識別します</p>
                                    <p><b>注:</b> 2024 年 4 月以降は、<code> IncrementExtracts</code>、<code>RefreshExtracts</code>、および <code>RefreshExtractsViaBridge</code> ジョブにのみ、表にリストされているすべての属性のデータが含まれます。他のジョブ タイプの属性は現在開発中であり、将来のリリースに含まれる予定です。</p>
                                </td>
                            </tr>
                            <tr>
                                <td>notes</td>
                                <td>文字列</td>
                                <td>ジョブの注釈</td>
                            </tr>
                            <tr>
                                <td>objLuid</td>
                                <td>文字列</td>
                                <td>タスクの中には、特定のワークブックまたはデータ ソースに固有のものがあります。そのような場合、obj_type で示されるように、object_luid は、ワークブック テーブルまたはデータ ソース テーブルのどちらかの関連項目のプライマリ キーになります。</td>
                            </tr>
                            <tr>
                                <td>objName</td>
                                <td>文字列</td>
                                <td>関連付けられているオブジェクトの名前。上述の Obj_luid と組み合わせて使用されます。</td>
                            </tr>
                            <tr>
                                <td>objOwnerLuid</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトを所有するユーザーへの外部キー参照。</td>
                            </tr>
                            <tr>
                                <td>objOwnerName</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトを所有するユーザーの名前</td>
                            </tr>
                            <tr>
                                <td>objRepositoryUrl</td>
                                <td>文字列</td>
                                <td>
                                    <p>ワークブックやデータ ソースを一意に識別し、URL でオブジェクトを参照するときに使用します。この値は、ワークブックやデータ ソース名の ASCII 文字から派生します。</p>
                                </td>
                            </tr>
                            <tr>
                                <td>objRevision</td>
                                <td>文字列</td>
                                <td>リビジョン番号。1.0 から始まり、再パブリッシュするたびに 0.1 ずつ増加します。</td>
                            </tr>
                            <tr>
                                <td>objSize</td>
                                <td>整数</td>
                                <td>ジョブのターゲット オブジェクト情報を保存するために使用されるバイト数</td>
                            </tr>
                            <tr>
                                <td>objType</td>
                                <td>文字列</td>
                                <td>ワークブックまたはデータ ソース。obj_luid と組み合わせて使用します。</td>
                            </tr>
                            <tr>
                                <td>podName</td>
                                <td>文字列</td>
                                <td>ジョブを処理した Tableau ポッドの名前</td>
                            </tr>
                            <tr>
                                <td>projectLuid</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトが存在するプロジェクトへの外部キー参照。</td>
                            </tr>
                            <tr>
                                <td>projectName</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトを含むプロジェクトの名前</td>
                            </tr>
                            <tr>
                                <td>projectOwnerEmail</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトを含むプロジェクトを所有するユーザーのメール アドレス</td>
                            </tr>
                            <tr>
                                <td>projectOwnerLuid</td>
                                <td>文字列</td>
                                <td>ジョブのターゲット オブジェクトを含むプロジェクトを所有するユーザーへの外部キー参照</td>
                            </tr>
                            <tr>
                                <td>scheduleLuid</td>
                                <td>文字列</td>
                                <td>タスクのスケジュール LUID。ジョブが手動で開始された場合は NULL になることがあります。</td>
                            </tr>
                            <tr>
                                <td>scheduleName</td>
                                <td>文字列</td>
                                <td>タスクのスケジュール名。ジョブが手動で開始された場合は NULL になることがあります。</td>
                            </tr>
                            <tr>
                                <td>siteId</td>
                                <td>整数</td>
                                <td>サイトの ID</td>
                            </tr>
                            <tr>
                                <td>siteName</td>
                                <td>文字列</td>
                                <td>Tableau サイトの名前</td>
                            </tr>
                            <tr>
                                <td>taskId</td>
                                <td>整数</td>
                                <td>タスクの ID。ジョブが手動で開始された場合は NULL になることがあります。</td>
                            </tr>
                            <tr>
                                <td>taskLuid</td>
                                <td>文字列</td>
                                <td>タスクの LUID。ジョブが手動で開始された場合は NULL になることがあります。</td>
                            </tr>
                            <tr>
                                <td>timeZone</td>
                                <td>整数</td>
                                <td>ジョブのタイム ゾーン</td>
                            </tr>
                        </tbody>
                    </table>

## bridge\_client\_register

`bridge_client_register` イベントは、Tableau Bridge イベントを登録したときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>agentName</td><td>文字列</td><td>イベントに関連付けられている Bridge クライアントの名前</td></tr><tr><td>deviceId</td><td>文字列</td><td>Bridge クライアントによって生成されたデバイス ID</td></tr><tr><td>poolId</td><td>文字列</td><td>Bridge クライアントに関連付けられているプールの ID</td></tr><tr><td>siteId</td><td>文字列</td><td>Bridge クライアントが登録されているサイトの ID</td></tr><tr><td>timeZoneId</td><td>文字列</td><td>Bridge クライアントが登録されているタイム ゾーン</td></tr><tr><td>userName</td><td>文字列</td><td>Bridge クライアントを登録したユーザーの名前</td></tr></tbody></table>

## bridge\_client\_status

`bridge_client_status` イベントは、Tableau Bridge クライアントの接続ステータスとメタデータを記録します。このイベントを使用して、サイト上の Bridge クライアントのヘルス、バージョン、プールの割り当てを監視します。

このイベントは、次の場合に発生します。

- クライアントが切断されます。ステータス チェックは 30 秒ごとに行われます。クライアントが応答しない場合は、システムによって切断がログに記録されます。
- クライアントが再接続されます。
- クライアントは 24 時間接続されたままになります。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>bridgeClientComputerName</td><td>文字列</td><td>Bridge クライアントがインストールされているコンピューターの名前</td></tr><tr><td>Bridge クライアントの接続ステータス</td><td>文字列</td><td>Bridge クライアントの接続ステータス。<code>Connected</code> または <code>Disconnected</code>。</td></tr><tr><td>bridgeClientDeviceLuid</td><td>文字列</td><td>Bridge クライアント コンピューターの LUID</td></tr><tr><td>bridgeClientLastConnectedTime</td><td>文字列</td><td>Bridge クライアント接続が前回成功した日時</td></tr><tr><td>bridgeClientOperationSystem</td><td>文字列</td><td>Bridge クライアント コンピューターで実行されているオペレーティング システム。<code>Windows</code> または <code>Linux</code>。</td></tr><tr><td>bridgeClientOwnerLuid</td><td>文字列</td><td>Bridge クライアントを登録したユーザーの LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>文字列</td><td>Bridge クライアントを登録したユーザーの名前</td></tr><tr><td>bridgeClientVersion</td><td>文字列</td><td>Tableau Bridge クライアント ソフトウェアのバージョン</td></tr><tr><td>poolLuid</td><td>文字列</td><td>接続ステータスが変更されたときに Bridge クライアントが割り当てられていたプールの LUID</td></tr><tr><td>siteId</td><td>文字列</td><td>Bridge クライアントが登録されているサイトの ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Bridge クライアントが登録されているサイトの名前</td></tr></tbody></table>

## bridge\_job

`bridge_job` イベントは、Tableau Bridge クライアントによって実行されたジョブを追跡します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>bridgeClientComputerName</td><td>文字列</td><td>Bridge クライアント コンピューターの名前</td></tr><tr><td>bridgeClientDeviceLuid</td><td>文字列</td><td>Bridge クライアント ホスト コンピューターのデバイス LUID</td></tr><tr><td>bridgeClientOwnerLuid</td><td>文字列</td><td>Bridge クライアントを作成したユーザーの LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>文字列</td><td>Bridge クライアントを作成したユーザーの名前</td></tr><tr><td>bridgeClientVersion</td><td>文字列</td><td>コンピューターにインストールされている Bridge クライアントのバージョン</td></tr><tr><td>duration</td><td>long</td><td>Job の実行にかかった時間 (ミリ秒)。</td></tr><tr><td>eventState</td><td>文字列</td><td>ジョブの状態</td></tr><tr><td>jobId</td><td>整数</td><td>ジョブの ID</td></tr><tr><td>jobLuid</td><td>文字列</td><td>ジョブの LUID</td></tr><tr><td>jobType</td><td>文字列</td><td>ジョブの種類</td></tr><tr><td>notes</td><td>文字列</td><td>ジョブの注釈</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。<code>objType</code> フィールドで示されるように、ワークブックまたはデータ ソース テーブルのプライマリ キーとして機能します。</td></tr><tr><td>objName</td><td>文字列</td><td>関連付けられたオブジェクト (ワークブックまたはデータ ソース) の名前。オブジェクトを一意に識別するために、<code>objLuid</code> と共に使用します。</td></tr><tr><td>objRepositoryUrl</td><td>文字列</td><td>関連オブジェクト (ワークブックまたはデータ ソース) の固有の名前。名前の ASCII文字 から生成され、URL で参照する際に使用できます。</td></tr><tr><td>objRevision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、再パブリッシュするたびに 0.1 ずつ増加します。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。オブジェクトを一意に識別するために、<code>objLuid</code> と共に使用します。</td></tr><tr><td>poolId</td><td>文字列</td><td>Bridge クライアントが割り当てられているプールの ID</td></tr><tr><td>プール名</td><td>文字列</td><td>Bridge クライアントが割り当てられているプールの名前</td></tr><tr><td>siteId</td><td>文字列</td><td>Bridge クライアントが登録されているサイトの ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Bridge クライアントに関連しているサイトの名前</td></tr></tbody></table>

## capacity\_utilization

`capacity_utilization` イベントは、各サイトおよび容量タイプごとの容量消費レベルを示します。5 分ごとにイベントが 1 件記録されます。その期間中に容量タイプのアクティビティがない場合、イベントはログに記録されません。1 つのイベントは、1 つの使用率の測定間隔を対象とします。この測定間隔は、容量の使用状況と上限を測定および報告するために使用される時間枠です。イベントの値は、その測定間隔中に記録されたピーク値を反映したものであり、平均値ではありません。これらの値はそれぞれ独立してピークに達するため、測定間隔内で最大値を記録するタイミングは、値ごとに異なる場合があります。その結果、`capacityConsumed` を `capacityLimit` で割った値が `percentageCapacityConsumed` と等しくならない場合があります。

このイベントのデータを独自のログベースの監視ツールで使用することで、テナント内のすべてのサイトにおける容量使用率を追跡し、視覚化できます。また、GitHub で利用できるオープンソース ツールである [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader) を使用することもできます。

**注:** ライセンス エディションによっては、アクティビティ ログに、サイトに適用されない容量タイプの容量使用率イベントが含まれる場合があります。Tableau Cloud Managerに表示される容量消費量は、お使いのライセンス エディションに対して正確な値を維持します。詳細については、Salesforce ヘルプの「[容量使用率の既知の問題](https://help.salesforce.com/s/issue?id=a02g700000BAGuo)」を参照してください。

<table class="simple-table" style="max-width: 100%;">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 10%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>属性名</th>
                                <th>タイプ</th>
                                <th>説明</th>
                            </tr>
                            <tr>
                                <td>capacityConsumed</td>
                                <td>long</td>
                                <td>使用率の測定間隔中に消費された容量。<code>capacityLimitStrategy</code> が <code>concurrency</code> の場合、この値はピーク時の同時使用量を表します。<code>fixed_window</code> または <code>rolling_window</code> の場合、ピーク時の消費量です。</td>
                            </tr>
                            <tr>
                                <td>capacityLimit</td>
                                <td>long</td>
                                <td>測定期間中にこの容量タイプに対してサイトに割り当てられた合計容量。</td>
                            </tr>
                            <tr>
                                <td>capacityLimitStrategy</td>
                                <td>文字列</td>
                                <td>容量の消費を制限および測定するために使用される戦略。表示される値は次のとおりです。<ul><li><b>concurrency:</b> 最大同時使用量。</li><li><b>fixed_window:</b> スケジュールに従ってリセットされる固定タイム ウィンドウでの使用量。</li><li><b>rolling_window:</b> 段階的に調整されるローリング タイム ウィンドウでの使用量。</li></ul></td>
                            </tr>
                            <tr>
                                <td>capacityName</td>
                                <td>文字列</td>
                                <td>容量タイプの正規名。</td>
                            </tr>
                            <tr>
                                <td>percentageCapacityConsumed</td>
                                <td>整数</td>
                                <td>測定間隔中の上限に対するピーク時の容量消費量の割合 (整数に四捨五入)。たとえば、ピーク使用率が 72.6% の場合は、73 として報告されます。その時点で上限が厳密に適用されていない容量タイプでは、この値が 100 を超える場合があります。</td>
                            </tr>
                            <tr>
                                <td>utilizationIntervalDurationSeconds</td>
                                <td>long</td>
                                <td>使用率の測定間隔の長さ (秒)。間隔は <code>utilizationIntervalStartTime</code> に開始し、この属性で指定された秒数だけ継続します。この属性と <code>utilizationIntervalStartTime</code> は常に一緒に含まれます。</td>
                            </tr>
                            <tr>
                                <td>utilizationIntervalStartTime</td>
                                <td>文字列</td>
                                <td>使用率の測定間隔の開始のタイムスタンプ。このイベント内のすべての測定値は、この時刻以降に記録されたものです。この属性と <code>utilizationIntervalDurationSeconds</code> は常に一緒に含まれます。</td>
                            </tr>
                        </tbody>
                    </table>

## content\_owner\_change

`content_owner_change` イベントは、コンテンツの所有者が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>所有者が変更されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>所有者が変更されたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>所有者が変更されたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>データ ソース、ワークブック、ビューなどのコンテンツ タイプ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>newOwnerId</td><td>整数</td><td>新しいコンテンツ所有者の ID</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいコンテンツ所有者の LUID</td></tr><tr><td>oldOwnerId</td><td>整数</td><td>古いコンテンツ所有者の ID</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>古いコンテンツ所有者の LUID</td></tr></tbody></table>

## create\_delete\_group

`create_delete_group` イベントは、グループが作成または削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupDomain</td><td>文字列</td><td>ローカルなどのグループのドメイン</td></tr><tr><td>groupId</td><td>整数</td><td>グループの ID</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの LUID</td></tr><tr><td>groupName</td><td>文字列</td><td>パーミッションが変更されたグループの名前</td></tr><tr><td>groupOperation</td><td>文字列</td><td>グループ操作: 作成または削除</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## create\_delete\_group\_set

`create_delete_group_set` イベントは、グループ セットが作成または削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupSetId</td><td>整数</td><td>グループ セットの ID</td></tr><tr><td>groupSetLuid</td><td>文字列</td><td>グループ セットの LUID</td></tr><tr><td>groupSetName</td><td>文字列</td><td>作成または削除されるグループ セットの名前</td></tr><tr><td>groupSetOperation</td><td>文字列</td><td>グループセット操作: 作成または削除</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## create\_permissions

`create_permissions` イベントは、新しい明示的なパーミッション ルールが作成されたときにログに記録されます

**注記:** 2024 年 10 月に非推奨になりました。代わりに [set\_permissions](#set-permissions) を使用してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツ アイテムの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_all\_permissions

`delete_all_permissions` イベントは、コンテンツに対する明示的なパーミッション ルールがすべて削除されたときにログに記録されます (通常はコンテンツが削除されたときに記録されます)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_permissions

`delete_permissions` イベントは、REST API を介してコンテンツ アイテムから明示的なパーミッション ルールが削除されたときにログに記録されます。詳細については、Tableau REST API ヘルプの「[パーミッション メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_permissions.htm)」を参照してください。

パーミッションを削除するその他の方法は、異なるイベントとしてログに記録されます。

- \[パーミッション\] ダイアログで機能を削除すると、被付与者のパーミッション セット全体が置き換えられるため、`permissionType` が `unspecified` の `set_permissions` イベントとしてログに記録されます。
- コンテンツの削除は `delete_all_permissions` としてログに記録されます。
- ユーザーまたはグループの削除は `delete_permissions_grantee` としてログに記録されます。

すべてのパーミッションの削除をキャプチャするには、`set_permissions`、`delete_all_permissions`、および `delete_permissions_grantee` を監視します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_permissions\_grantee

`delete_permissions_grantee` イベントは、ユーザーまたはグループに対する明示的なパーミッション ルールがすべて削除されたときにログに記録されます (通常はユーザーまたはグループが削除されたときに記録されます)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## display\_sheet\_tabs

`display_sheet_tabs` イベントは、ワークブックの "タブ付きビュー"の値が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>workbookId</td><td>整数</td><td>ワークブックの ID</td></tr></tbody></table>

## hist\_access\_authoring\_view

`hist_access_authoring_view` イベントは、ユーザーがビューを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_access\_datasource

`hist_access_datasource` イベントは、ユーザーがデータ ソースにアクセスしたときにログに記録されます。

**注:** このイベント タイプの部分的なデータのみを API で使用できます。完全なイベント ログを表示するには、\[アクティビティ ログ\] を設定して、ログ データを分析用に Amazon S3 バケットに送信します。詳細については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_access\_datasource\_remotely

`hist_access_datasource_remotely` イベントは、ユーザーが Tableau Bridge からデータ ソースにアクセスしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_access\_metric

`hist_access_metric` イベントは、ユーザーがサイトでメトリクスを操作したときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするカスタム ビューの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>メトリクスを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>メトリクスを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビューの一意の ID</td></tr></tbody></table>

## hist\_access\_summary\_data

`hist_access_summary_data` イベントは、ユーザーが \[サマリー データ\] ウィンドウにアクセスするときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>contentVersion</td>
                                    <td>整数</td>
                                    <td>ワークブックのバージョン。パブリッシュするたびに 1 ずつ増加します。</td>
                                </tr>
                                <tr>
                                    <td>dataEngineExtracts</td>
                                    <td>ブール値</td>
                                    <td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>defaultViewIndex</td>
                                    <td>整数</td>
                                    <td>既定で表示されるビューを示します</td>
                                </tr>
                                <tr>
                                    <td>displayTabs</td>
                                    <td>ブール値</td>
                                    <td>ワークブックのシートがタブとして表示されるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>documentVersion</td>
                                    <td>文字列</td>
                                    <td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td>
                                </tr>
                                <tr>
                                    <td>extractsIncrementedAt</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>最後に増分抽出更新されたときのタイムスタンプ</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>extractsRefreshedAt</td>
                                    <td>文字列</td>
                                    <td>最後に抽出更新されたときのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>firstPublishedAt</td>
                                    <td>文字列</td>
                                    <td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td>
                                </tr>
                                <tr>
                                    <td>incrementableExtracts</td>
                                    <td>ブール値</td>
                                    <td>増分抽出更新を実行できるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>isPrivate</td>
                                    <td>ブール値</td>
                                    <td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td>
                                </tr>
                                <tr>
                                    <td>lastPublishedAt</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td>
                                </tr>
                                <tr>
                                    <td>modifiedByUserLuid</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td>
                                </tr>
                                <tr>
                                    <td>name</td>
                                    <td>文字列</td>
                                    <td>ワークブックの名前</td>
                                </tr>
                                <tr>
                                    <td>ownerLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td>
                                </tr>
                                <tr>
                                    <td>ownerName</td>
                                    <td>文字列</td>
                                    <td>ワークブックを所有するユーザーの名前</td>
                                </tr>
                                <tr>
                                    <td>projectLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>projectName</td>
                                    <td>文字列</td>
                                    <td>ワークブックを含むプロジェクトの名前</td>
                                </tr>
                                <tr>
                                    <td>publishedAllSheets</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td>
                                </tr>
                                <tr>
                                    <td>refreshableExtracts</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内の抽出が更新可能かどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>repositoryUrl</td>
                                    <td>文字列</td>
                                    <td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td>
                                </tr>
                                <tr>
                                    <td>revision</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>sheetName</td>
                                    <td>文字列</td>
                                    <td>データにアクセスしたシートの名前</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>size</td>
                                    <td>整数</td>
                                    <td>ワークブックのサイズ (バイト単位)</td>
                                </tr>
                                <tr>
                                    <td>thumbUserLuid</td>
                                    <td>文字列</td>
                                    <td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td>
                                </tr>
                                <tr>
                                    <td>viewCount</td>
                                    <td>整数</td>
                                    <td>ワークブックに関連付けられているビューの数をカウントします</td>
                                </tr>
                                <tr>
                                    <td>workbookLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブックの一意の ID</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_access\_underlying\_data

`hist_access_underlying_data` イベントは、ユーザーが \[参照元データ\] ウィンドウにアクセスするときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>contentVersion</td>
                                    <td>整数</td>
                                    <td>ワークブックのバージョン。パブリッシュするたびに 1 ずつ増加します。</td>
                                </tr>
                                <tr>
                                    <td>dataEngineExtracts</td>
                                    <td>ブール値</td>
                                    <td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>defaultViewIndex</td>
                                    <td>整数</td>
                                    <td>既定で表示されるビューを示します</td>
                                </tr>
                                <tr>
                                    <td>displayTabs</td>
                                    <td>ブール値</td>
                                    <td>ワークブックのシートがタブとして表示されるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>documentVersion</td>
                                    <td>文字列</td>
                                    <td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td>
                                </tr>
                                <tr>
                                    <td>extractsIncrementedAt</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>最後に増分抽出更新されたときのタイムスタンプ</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>extractsRefreshedAt</td>
                                    <td>文字列</td>
                                    <td>最後に抽出更新されたときのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>firstPublishedAt</td>
                                    <td>文字列</td>
                                    <td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td>
                                </tr>
                                <tr>
                                    <td>incrementableExtracts</td>
                                    <td>ブール値</td>
                                    <td>増分抽出更新を実行できるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>isPrivate</td>
                                    <td>ブール値</td>
                                    <td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td>
                                </tr>
                                <tr>
                                    <td>lastPublishedAt</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td>
                                </tr>
                                <tr>
                                    <td>modifiedByUserLuid</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td>
                                </tr>
                                <tr>
                                    <td>name</td>
                                    <td>文字列</td>
                                    <td>ワークブックの名前</td>
                                </tr>
                                <tr>
                                    <td>ownerLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td>
                                </tr>
                                <tr>
                                    <td>ownerName</td>
                                    <td>文字列</td>
                                    <td>ワークブックを所有するユーザーの名前</td>
                                </tr>
                                <tr>
                                    <td>projectLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>projectName</td>
                                    <td>文字列</td>
                                    <td>ワークブックを含むプロジェクトの名前</td>
                                </tr>
                                <tr>
                                    <td>publishedAllSheets</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td>
                                </tr>
                                <tr>
                                    <td>refreshableExtracts</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内の抽出が更新可能かどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>repositoryUrl</td>
                                    <td>文字列</td>
                                    <td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td>
                                </tr>
                                <tr>
                                    <td>revision</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>sheetName</td>
                                    <td>文字列</td>
                                    <td>データにアクセスしたシートの名前</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>size</td>
                                    <td>整数</td>
                                    <td>ワークブックのサイズ (バイト単位)</td>
                                </tr>
                                <tr>
                                    <td>thumbUserLuid</td>
                                    <td>文字列</td>
                                    <td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td>
                                </tr>
                                <tr>
                                    <td>viewCount</td>
                                    <td>整数</td>
                                    <td>ワークブックに関連付けられているビューの数をカウントします</td>
                                </tr>
                                <tr>
                                    <td>workbookLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブックの一意の ID</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_access\_view

`hist_access_view` イベントは、ユーザーがビューにアクセスしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>actorExternalId</td><td>文字列</td><td>アクティブなユーザーの外部 IDこれはアクター タイプに依存する不透明な識別子です。たとえば、ユーザーのメールである可能性があります。オンデマンド アクセスを通じてコンテンツにアクセスするユーザーの識別子を表示することもできます。</td></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_activate\_site

`hist_activate_site event` は、Tableau サイトが有効になったときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_add\_user\_to\_group

`hist_add_user_to_group` イベントは、ユーザーがグループに追加されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>グループの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>グループに追加されたユーザーの LUID</td></tr><tr><td>userName</td><td>文字列</td><td>グループに追加されたユーザーの名前</td></tr></tbody></table>

## hist\_append\_to\_datasource\_extract

`hist_append_to_datasource_extract` イベントは、データがデータ抽出に追加されると、ログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_bulk\_delete\_columns

`hist_bulk_delete_columns` イベントは、データ ソースから列が削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>columnLuid</td>
                                    <td>文字列</td>
                                    <td>列の一意の ID</td>
                                </tr>
                                <tr>
                                    <td>説明</td>
                                    <td>文字列</td>
                                    <td>パブリッシュされた列の説明</td>
                                </tr>
                                <tr>
                                    <td>name</td>
                                    <td>文字列</td>
                                    <td>パブリッシュされた列の名前</td>
                                </tr>
                                <tr>
                                    <td>ownerLuid</td>
                                    <td>文字列</td>
                                    <td>列所有者のユーザー LUID</td>
                                </tr>
                                <tr>
                                    <td>ownerName</td>
                                    <td>文字列</td>
                                    <td>列の所有者の名前。</td>
                                </tr>
                                <tr>
                                    <td>projectLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>列を含むプロジェクトの LUID</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>projectName</td>
                                    <td>文字列</td>
                                    <td>列を含むプロジェクトの名前</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_change\_collection\_ownership

`hist_change_collection_ownership` イベントは、コレクション所有者が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>collectionLuid</td><td>文字列</td><td>コレクションの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>コレクションの説明</td></tr><tr><td>name</td><td>文字列</td><td>コレクションの名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいコレクション所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>新しいコレクション所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>以前のコレクション所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>以前のコレクション所有者の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コレクション所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コレクション所有者の名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_change\_data\_role\_ownership

`hist_change_data_role_ownership` イベントは、データの役割の所有権が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>データの役割の一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>データの役割の新しい所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>データの役割の新しい所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>データの役割の以前の所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>データの役割の以前の所有者の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_change\_database\_contact

`hist_change_database_contact` イベントは、データベースの連絡先が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>databaseLuid</td><td>文字列</td><td>データベースの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>データベースの説明</td></tr><tr><td>name</td><td>文字列</td><td>データベースの名前</td></tr><tr><td>newContactLuid</td><td>文字列</td><td>新しい連絡先の LUID</td></tr><tr><td>newContactName</td><td>文字列</td><td>新しい連絡先の名前</td></tr><tr><td>oldContactLuid</td><td>文字列</td><td>以前の連絡先の LUID</td></tr><tr><td>oldContactName</td><td>文字列</td><td>以前の連絡先の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データベース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データベース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データベースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データベースを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_change\_datasource\_ownership

`hist_change_datasource_ownership` イベントは、データ ソース所有者が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいデータ ソース所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>新しいデータ ソース所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>以前のデータ ソース所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>以前のデータ ソース所有者の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_change\_flow\_ownership

`hist_change_flow_ownership` イベントは、フロー所有者が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいフロー所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>新しいフロー所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>以前のフロー所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>以前のフロー所有者の名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_change\_metric\_ownership

`hist_change_metric_ownership` イベントは、メトリクス所有者が変更されたときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするカスタム ビューの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいメトリクス所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>新しいメトリクス所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>以前のメトリクス所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>以前のメトリクス所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>メトリクスを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>メトリクスを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビューの一意の ID</td></tr></tbody></table>

## hist\_change\_project\_ownership

`hist_change_project_ownership` イベントは、プロジェクトの所有権が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プロジェクトの説明</td></tr><tr><td>name</td><td>文字列</td><td>プロジェクトの名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいプロジェクト所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>新しいプロジェクト所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>以前のプロジェクト所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>以前のプロジェクト所有者の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>プロジェクト所有者の LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>プロジェクト所有者の名前</td></tr><tr><td>parentProjectLuid</td><td>文字列</td><td>親オブジェクトの LUID。最上位プロジェクトの場合、値は NULL です。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>文字列</td><td>プロジェクトの状態。既定値はアクティブです。それ以外の値は、プロジェクトが非アクティブであることを示します。</td></tr></tbody></table>

## hist\_change\_published\_connection\_ownership

`hist_change_published_connection_ownership` イベントは、パブリッシュされた接続の所有権が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>有効化済み</td><td>ブール値</td><td>パブリッシュされた接続が使用可能かどうかを示します</td></tr><tr><td>説明</td><td>文字列</td><td>パブリッシュされた接続の説明</td></tr><tr><td>name</td><td>文字列</td><td>パブリッシュされた接続の名前</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>パブリッシュされた接続の新しい所有者の LUID</td></tr><tr><td>newOwnerName</td><td>文字列</td><td>パブリッシュされた接続の新しい所有者の名前</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>パブリッシュされた接続の以前の所有者の LUID</td></tr><tr><td>oldOwnerName</td><td>文字列</td><td>パブリッシュされた接続の以前の所有者の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>パブリッシュされた接続の所有者の LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>パブリッシュされた接続の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>パブリッシュされた接続を含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>パブリッシュされた接続を含むプロジェクトの名前</td></tr><tr><td>publishedConnectionLuid</td><td>文字列</td><td>パブリッシュされた接続の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_change\_site\_extract\_encryption\_mode

従来の変更サイトは、history\_events から暗号化モード イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_change\_table\_contact

`hist_change_table_contact` イベントは、テーブルの連絡先が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>テーブルの説明</td></tr><tr><td>name</td><td>文字列</td><td>テーブルの名前</td></tr><tr><td>newContactLuid</td><td>文字列</td><td>新しい連絡先の LUID</td></tr><tr><td>newContactName</td><td>文字列</td><td>新しい連絡先の名前</td></tr><tr><td>oldContactLuid</td><td>文字列</td><td>以前の連絡先の LUID</td></tr><tr><td>oldContactName</td><td>文字列</td><td>以前の連絡先の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>テーブル所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>テーブル所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>テーブルを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>テーブルを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>tableLuid</td><td>文字列</td><td>テーブルの一意の ID</td></tr></tbody></table>

## hist\_change\_workbook\_ownership

`hist_change_workbook_ownership` イベントは、ワークブックの所有権が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>contentVersion</td>
                                    <td>整数</td>
                                    <td>ワークブックのバージョン。パブリッシュするたびに 1 ずつ増加します。</td>
                                </tr>
                                <tr>
                                    <td>dataEngineExtracts</td>
                                    <td>ブール値</td>
                                    <td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>defaultViewIndex</td>
                                    <td>整数</td>
                                    <td>既定で表示されるビューを示します</td>
                                </tr>
                                <tr>
                                    <td>displayTabs</td>
                                    <td>ブール値</td>
                                    <td>ワークブックのシートがタブとして表示されるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>documentVersion</td>
                                    <td>文字列</td>
                                    <td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td>
                                </tr>
                                <tr>
                                    <td>extractsIncrementedAt</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>最後に増分抽出更新されたときのタイムスタンプ</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>extractsRefreshedAt</td>
                                    <td>文字列</td>
                                    <td>最後に抽出更新されたときのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>firstPublishedAt</td>
                                    <td>文字列</td>
                                    <td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td>
                                </tr>
                                <tr>
                                    <td>incrementableExtracts</td>
                                    <td>ブール値</td>
                                    <td>増分抽出更新を実行できるかどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>isPrivate</td>
                                    <td>ブール値</td>
                                    <td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td>
                                </tr>
                                <tr>
                                    <td>lastPublishedAt</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td>
                                </tr>
                                <tr>
                                    <td>modifiedByUserLuid</td>
                                    <td>文字列</td>
                                    <td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td>
                                </tr>
                                <tr>
                                    <td>name</td>
                                    <td>文字列</td>
                                    <td>ワークブックの名前</td>
                                </tr>
                                <tr>
                                    <td>newOwnerLuid</td>
                                    <td>文字列</td>
                                    <td>新しいプロジェクト所有者の LUID</td>
                                </tr>
                                <tr>
                                    <td>newOwnerName</td>
                                    <td>文字列</td>
                                    <td>新しいプロジェクト所有者の名前</td>
                                </tr>
                                <tr>
                                    <td>oldOwnerLuid</td>
                                    <td>文字列</td>
                                    <td>以前のプロジェクト所有者の LUID</td>
                                </tr>
                                <tr>
                                    <td>oldOwnerName</td>
                                    <td>文字列</td>
                                    <td>以前のプロジェクト所有者の名前</td>
                                </tr>
                                <tr>
                                    <td>ownerLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td>
                                </tr>
                                <tr>
                                    <td>ownerName</td>
                                    <td>文字列</td>
                                    <td>ワークブック所有者の名前</td>
                                </tr>
                                <tr>
                                    <td>projectLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>projectName</td>
                                    <td>文字列</td>
                                    <td>ワークブックを含むプロジェクトの名前</td>
                                </tr>
                                <tr>
                                    <td>publishedAllSheets</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td>
                                </tr>
                                <tr>
                                    <td>refreshableExtracts</td>
                                    <td>ブール値</td>
                                    <td>ワークブック内の抽出が更新可能かどうかを示します</td>
                                </tr>
                                <tr>
                                    <td>repositoryUrl</td>
                                    <td>文字列</td>
                                    <td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td>
                                </tr>
                                <tr>
                                    <td>revision</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>size</td>
                                    <td>整数</td>
                                    <td>ワークブックのサイズ (バイト単位)</td>
                                </tr>
                                <tr>
                                    <td>thumbUserLuid</td>
                                    <td>文字列</td>
                                    <td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td>
                                </tr>
                                <tr>
                                    <td>viewCount</td>
                                    <td>整数</td>
                                    <td>ワークブックに関連付けられているビューの数をカウントします</td>
                                </tr>
                                <tr>
                                    <td>workbookLuid</td>
                                    <td>文字列</td>
                                    <td>ワークブックの一意の ID</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_create\_collection

`hist_create_collection` イベントは、ユーザーがコレクションを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>collectionLuid</td><td>文字列</td><td>コレクションの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>コレクションの説明</td></tr><tr><td>name</td><td>文字列</td><td>コレクションの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コレクション所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コレクション所有者の名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_create\_column

`hist_create_column` イベントは、ユーザーが列を作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>columnLuid</td><td>文字列</td><td>列の一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>列の説明</td></tr><tr><td>name</td><td>文字列</td><td>列の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>列所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>列所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>列を含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>列を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_create\_data\_quality\_indicator

`hist_create_data_quality_indicator` イベントは、ユーザーがデータ品質に関する警告を作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataQualityIndicatorLuid</td><td>文字列</td><td>データ品質指標の一意の ID</td></tr><tr><td>dataQualityType</td><td>文字列</td><td>データ品質指標のタイプは、警告、非推奨、古いデータ、メンテナンス中、機密データ、またはカスタム値のいずれかです。</td></tr><tr><td>isActive</td><td>ブール値</td><td>データ品質指標がアクティブかどうかを示します</td></tr><tr><td>isSevere</td><td>ブール値</td><td>データ品質指標が深刻かどうかを示します</td></tr><tr><td>message</td><td>文字列</td><td>データ品質指標のメッセージ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userDisplayName</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの表示名</td></tr><tr><td>userLuid</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの LUID</td></tr></tbody></table>

## hist\_create\_database

`hist_create_database` イベントは、ユーザーがデータベースを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>databaseLuid</td><td>文字列</td><td>データベースの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>データベースの説明</td></tr><tr><td>name</td><td>文字列</td><td>データベースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データベース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データベース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データベースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データベースを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_create\_datasource\_extracts

`hist_create_datasource_extracts` イベントは、新しいデータ ソースの抽出が作成されたときにログに記録されます

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>データ ソースの詳細を含むメッセージ</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_create\_datasource\_task

`hist_create_datasource_task` イベントは、新しいデータ ソースのタスクが作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>active</td>
                                    <td>ブール値</td>
                                    <td>タスクがアクティブかどうかを示します。タスクが非アクティブな場合、スケジュールがトリガーされてもタスクは実行されません。</td>
                                </tr>
                                <tr>
                                    <td>consecutiveFailureCount</td>
                                    <td>整数</td>
                                    <td>タスクが失敗した回数</td>
                                </tr>
                                <tr>
                                    <td>creatorLuid</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーのユーザー ID</td>
                                </tr>
                                <tr>
                                    <td>creatorName</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーの名前</td>
                                </tr>
                                <tr>
                                    <td>historicalQueueTime</td>
                                    <td>整数</td>
                                    <td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>historicalRunTime</td>
                                    <td>整数</td>
                                    <td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>lastSuccessCompletedAt</td>
                                    <td>文字列</td>
                                    <td>最後に正常に完了したタスクのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>objLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>objName</td>
                                    <td>文字列</td>
                                    <td>オブジェクトの名前。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>objType</td>
                                    <td>文字列</td>
                                    <td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>priority</td>
                                    <td>整数</td>
                                    <td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td>
                                </tr>
                                <tr>
                                    <td>scheduleLuid</td>
                                    <td>文字列</td>
                                    <td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>状態</td>
                                    <td>整数</td>
                                    <td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td>
                                </tr>
                                <tr>
                                    <td>subtitle</td>
                                    <td>文字列</td>
                                    <td>タスクに関する追加情報を提供します</td>
                                </tr>
                                <tr>
                                    <td>taskLuid</td>
                                    <td>文字列</td>
                                    <td>タスクの UUIDREST APIで使用されます。</td>
                                </tr>
                                <tr>
                                    <td>title</td>
                                    <td>文字列</td>
                                    <td>タスクのタイトル。タスクに関する追加情報を提供します。</td>
                                </tr>
                                <tr>
                                    <td>type</td>
                                    <td>文字列</td>
                                    <td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_create\_datasource\_trigger

`hist_create_datasource_trigger` イベントは、データ ソースが作成された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_create\_flow\_task

`hist_create_flow_task` イベントは、新しいフロー タスクが作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>active</td>
                                    <td>ブール値</td>
                                    <td>タスクがアクティブかどうかを示します。タスクが非アクティブな場合、スケジュールがトリガーされてもタスクは実行されません。</td>
                                </tr>
                                <tr>
                                    <td>consecutiveFailureCount</td>
                                    <td>整数</td>
                                    <td>タスクが失敗した回数</td>
                                </tr>
                                <tr>
                                    <td>creatorLuid</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーのユーザー ID</td>
                                </tr>
                                <tr>
                                    <td>creatorName</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーの名前</td>
                                </tr>
                                <tr>
                                    <td>historicalQueueTime</td>
                                    <td>整数</td>
                                    <td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>historicalRunTime</td>
                                    <td>整数</td>
                                    <td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>lastSuccessCompletedAt</td>
                                    <td>文字列</td>
                                    <td>最後に正常に完了したタスクのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>objLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>objName</td>
                                    <td>文字列</td>
                                    <td>オブジェクトの名前。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>objType</td>
                                    <td>文字列</td>
                                    <td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>priority</td>
                                    <td>整数</td>
                                    <td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td>
                                </tr>
                                <tr>
                                    <td>scheduleLuid</td>
                                    <td>文字列</td>
                                    <td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>状態</td>
                                    <td>整数</td>
                                    <td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td>
                                </tr>
                                <tr>
                                    <td>subtitle</td>
                                    <td>文字列</td>
                                    <td>タスクに関する追加情報を提供します</td>
                                </tr>
                                <tr>
                                    <td>taskLuid</td>
                                    <td>文字列</td>
                                    <td>タスクの UUIDREST APIで使用されます。</td>
                                </tr>
                                <tr>
                                    <td>title</td>
                                    <td>文字列</td>
                                    <td>タスクのタイトル。タスクに関する追加情報を提供します。</td>
                                </tr>
                                <tr>
                                    <td>type</td>
                                    <td>文字列</td>
                                    <td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_create\_flow\_trigger

`hist_create_flow_trigger` イベントは、フローが作成された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_create\_group

`hist_create_group` イベントは、グループが作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>グループの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_create\_linked\_task

`hist_create_linked_task` イベントは、順次実行されるリンクされたタスクを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>active</td>
                                    <td>ブール値</td>
                                    <td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td>
                                </tr>
                                <tr>
                                    <td>consecutiveFailureCount</td>
                                    <td>整数</td>
                                    <td>タスクが失敗した回数</td>
                                </tr>
                                <tr>
                                    <td>creatorLuid</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーのユーザー ID</td>
                                </tr>
                                <tr>
                                    <td>creatorName</td>
                                    <td>文字列</td>
                                    <td>タスクを作成したユーザーの名前</td>
                                </tr>
                                <tr>
                                    <td>historicalQueueTime</td>
                                    <td>整数</td>
                                    <td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>historicalRunTime</td>
                                    <td>整数</td>
                                    <td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>lastSuccessCompletedAt</td>
                                    <td>文字列</td>
                                    <td>最後に正常に完了したタスクのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>objLuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>objName</td>
                                    <td>文字列</td>
                                    <td>オブジェクトの名前。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>objType</td>
                                    <td>文字列</td>
                                    <td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td>
                                </tr>
                                <tr>
                                    <td>priority</td>
                                    <td>整数</td>
                                    <td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td>
                                </tr>
                                <tr>
                                    <td>scheduleLuid</td>
                                    <td>文字列</td>
                                    <td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td>
                                </tr>
                                <tr>
                                    <td>siteName</td>
                                    <td>文字列</td>
                                    <td>Tableau サイトの名前</td>
                                </tr>
                                <tr>
                                    <td>状態</td>
                                    <td>整数</td>
                                    <td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td>
                                </tr>
                                <tr>
                                    <td>subtitle</td>
                                    <td>文字列</td>
                                    <td>タスクに関する追加情報を提供します</td>
                                </tr>
                                <tr>
                                    <td>taskLuid</td>
                                    <td>文字列</td>
                                    <td>タスクの UUIDREST APIで使用されます。</td>
                                </tr>
                                <tr>
                                    <td>title</td>
                                    <td>文字列</td>
                                    <td>タスクのタイトル。タスクに関する追加情報を提供します。</td>
                                </tr>
                                <tr>
                                    <td>type</td>
                                    <td>文字列</td>
                                    <td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td>
                                </tr>
                            </tbody>
                        </table>

## hist\_create\_materialized\_views

`hist_create_materialized_views` イベントは、ワークブックでマテリアライズド ビューが正常に作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (マテリアライズド ビューを作成または削除した理由)。</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>eventType</td><td>文字列</td><td>イベントのタイプマテリアライズド ビューを作成、削除、暗号化、復号、または再キー化します。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_create\_metric

`hist_create_metric` イベントは、ユーザーがサイトでメトリクスを作成したときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連付けられたプロジェクトの一意の ID。</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr></tbody></table>

## hist\_create\_project

`hist_create_project` イベントは、ユーザーがサイトでプロジェクトを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プロジェクトの説明</td></tr><tr><td>name</td><td>文字列</td><td>プロジェクトの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>プロジェクト所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>プロジェクト所有者の名前</td></tr><tr><td>parentProjectLuid</td><td>文字列</td><td>親オブジェクトの LUID。最上位プロジェクトの場合、値は NULL です。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの一意の識別子</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>文字列</td><td>プロジェクトの状態。既定値はアクティブです。それ以外の値は、プロジェクトが非アクティブであることを示します。</td></tr></tbody></table>

## hist\_create\_schedule

`hist_create_schedule` イベントは、ユーザーがサイトでスケジュールを作成したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_create\_site

レガシーは history\_events からサイトを作成します

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_create\_subscription\_task

`hist_create_subscription_task` イベントは、サブスクリプション タスクが作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_create\_system\_user

`hist_create_system_user` イベントは、システム ユーザーが追加されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_create\_table

`hist_create_table` イベントは、サイトでデータベース表が作成されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>テーブルの説明</td></tr><tr><td>name</td><td>文字列</td><td>テーブルの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>テーブル所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>テーブル所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>テーブルを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>テーブルを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>tableLuid</td><td>文字列</td><td>テーブルの一意の ID</td></tr></tbody></table>

## hist\_create\_user

`hist_create_user event` は、ユーザーがサイトにを追加されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_create\_workbook\_extracts

`hist_create_workbook_extracts` イベントは、抽出を含むワークブックに変更が加えられたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_create\_workbook\_task

`hist_create_workbook_task` イベントは、ワークブックに関連するタスクに対するログを記録します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts

従来の復号データソースは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts\_request

従来の復号化データソースは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの一意の ID</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts

従来の復号フローの下書きは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts\_request

従来の復号フローの下書きは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts

従来の復号フローは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>パブリッシュごとに 1 つ増分するフロー ファイルのバージョン。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts\_request

従来の復号フローは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>パブリッシュごとに 1 つ増分するフロー ファイルのバージョン。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_decrypt\_materialized\_views

hist\_decrypt\_materialized\_views イベントは、ワークブックでマテリアライズド ビューが正常に作成された時にログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (マテリアライズド ビューを作成または削除した理由)。</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>eventType</td><td>文字列</td><td>イベントのタイプマテリアライズド ビューを作成、削除、暗号化、復号、または再キー化します。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_decrypt\_site\_extracts\_request

従来の復号サイトは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts

従来の復号ワークブックは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts\_request

従来の復号ワークブックは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_delete\_access\_token

`hist_delete_access_token` イベントは、ユーザーがアクセス トークンを削除したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>siteName</td><td>文字列</td><td>アクセス トークンが削除される Tableau サイトの名前。</td></tr></tbody></table>

## hist\_delete\_collection

`hist_delete_collection` イベントは、コレクションが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>collectionLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>コレクションの説明</td></tr><tr><td>name</td><td>文字列</td><td>コレクションの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コレクションを所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コレクションを所有するユーザーの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_column

`hist_delete_column` イベントは、データベースの列が削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>columnLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>列の説明</td></tr><tr><td>name</td><td>文字列</td><td>列の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>列を所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>列を所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>列を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>列を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_data\_quality\_indicator

`hist_delete_data_quality_indicator` イベントは、データ品質に関する警告が削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataQualityIndicatorLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>dataQualityType</td><td>文字列</td><td>データ品質指標のタイプ</td></tr><tr><td>isActive</td><td>ブール値</td><td>データ品質指標がアクティブかどうかを示します</td></tr><tr><td>isSevere</td><td>ブール値</td><td>データ品質指標が深刻かどうかを示します</td></tr><tr><td>message</td><td>文字列</td><td>データ品質フィルターのメッセージ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userDisplayName</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの一意の ID</td></tr></tbody></table>

## hist\_delete\_data\_role

`hist_delete_data_role` イベントは、データの役割が削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_database

`hist_delete_database` イベントは、データベースが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>databaseLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データベースの説明</td></tr><tr><td>name</td><td>文字列</td><td>データベースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データベース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データベース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データベースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データベースを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_datasource

`hist_delete_datasource` イベントは、データ ソースを削除したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_delete\_datasource\_task

`hist_delete_datasource_task` イベントは、データ ソース関連のタスクが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_delete\_datasource\_trigger

`hist_delete_datasource_trigger` イベントは、データ ソースが削除された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_delete\_expired\_refresh\_token

`hist_delete_expired_refresh_token` イベントは、期限が切れた更新トークンがバックグラウンド プロセスによって削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>deviceName</td><td>文字列</td><td>更新トークンにに関連付けられたデバイス名</td></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>更新トークンの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_flow

`hist_delete_flow` イベントは、フローが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_delete\_flow\_draft

`hist_delete_flow_draft` イベントは、フローの下書きが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_delete\_flow\_task

`hist_delete_flow_task` イベントは、フロー関連のタスクが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_delete\_flow\_trigger

`hist_delete_flow_trigger`イベントは、フローが削除された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_delete\_group

`hist_delete_group` イベントは、グループが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>グループの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_linked\_task

`hist_delete_linked_task` イベントは、リンクされていて、かつ連続して実行するようにスケジュールされているタスクが削除されるとログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_delete\_materialized\_views

`hist_delete_materialized_views` イベンは、ワークブックでマテリアライズド ビューが正常に削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (マテリアライズド ビューを作成または削除した理由)。</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>eventType</td><td>文字列</td><td>イベントのタイプマテリアライズド ビューを作成、削除、暗号化、復号、または再キー化します。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_delete\_metric

`hist_delete_metric` イベントは、メトリクスが削除されたときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連付けられたプロジェクトの一意の ID。</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr></tbody></table>

## hist\_delete\_project

`hist_delete_project` イベントは、プロジェクトが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プロジェクトの説明</td></tr><tr><td>name</td><td>文字列</td><td>プロジェクトの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>プロジェクト所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>プロジェクト所有者の名前</td></tr><tr><td>parentProjectLuid</td><td>文字列</td><td>親オブジェクトの LUID。最上位プロジェクトの場合、値は NULL です。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの一意の識別子</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>文字列</td><td>プロジェクトの状態。既定値はアクティブです。それ以外の値は、プロジェクトが非アクティブであることを示します。</td></tr></tbody></table>

## hist\_delete\_refresh\_token\_session

`hist_delete_refresh_token_session` イベントは、更新トークンによって作成されたセッションが削除されたときにログに記録されます。

**注:** このイベント タイプの部分的なデータのみを API で使用できます。完全なイベント ログを表示するには、\[アクティビティ ログ\] を設定して、ログ データを分析用に Amazon S3 バケットに送信します。詳細については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>deviceName</td><td>文字列</td><td>更新トークンにに関連付けられたデバイス名</td></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>更新トークンの一意の ID</td></tr><tr><td>sessionId</td><td>文字列</td><td>セッションの ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_delete\_schedule

`hist_delete_schedule` イベントは、スケジュールが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_delete\_site

`hist_delete_site` イベントは、サイトが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_delete\_system\_user

`hist_delete_system_user` イベントは、システム ユーザーが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の識別子</td></tr></tbody></table>

## hist\_delete\_table

`hist_delete_table` イベントは、テーブルが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>テーブルの説明</td></tr><tr><td>name</td><td>文字列</td><td>テーブルの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>テーブル所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>テーブル所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>テーブルを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>テーブルを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>tableLuid</td><td>文字列</td><td>一意の識別子</td></tr></tbody></table>

## hist\_delete\_user

`hist_delete_user` イベントは、ユーザーがサイトから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_delete\_user\_from\_group

`hist_delete_user_from_group` イベントは、ユーザーがグループから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>グループの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>グループから削除されたユーザーの LUID</td></tr><tr><td>userName</td><td>文字列</td><td>グループから削除されたユーザーの名前</td></tr></tbody></table>

## hist\_delete\_view

`hist_delete_view` イベントは、ビューがサイトから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_delete\_workbook

`hist_delete_workbook` イベントは、ワークブックが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_delete\_workbook\_task

`hist_delete_workbook_task` イベントは、ワークブック関連のタスクが削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_disable\_linked\_task\_schedule

`hist_disable_linked_task_schedule` イベントは、リンクされたタスク スケジュールがオフに設定されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_disable\_schedule

`hist_disable_schedule` イベントは、スケジュールがオフに設定されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_download\_datasource

`hist_download_datasource` イベントは、データ ソースがサイトからダウンロードされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_download\_flow

`hist_download_flow` イベントは、フローがサイトからダウンロードされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_download\_flow\_draft

`hist_download_flow_draft` イベントは、フローの下書きがサイトからダウンロードされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_download\_workbook

`hist_download_workbook` イベントは、サイトからワークブックをダウンロードしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_enable\_linked\_task\_schedule

`hist_enable_linked_task_schedule` イベントは、スケジュールされているリンクされたタスクがオンに設定されるとログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_enable\_schedule

`hist_enable_schedule` イベントは、スケジュールがオンに設定されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts

従来の暗号化データソースは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts\_request

従来の暗号化データソースは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts

従来の暗号化フローの下書きは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts\_request

従来の暗号化フローの下書きは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts

従来の暗号化フローは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>パブリッシュごとに 1 つ増分するフロー ファイルのバージョン。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts\_request

従来の暗号化フローは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>パブリッシュごとに 1 つ増分するフロー ファイルのバージョン。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_encrypt\_materialized\_views

`hist_encrypt_materialized_views` イベントは、ワークブックでマテリアライズド ビューが正常に暗号化されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (マテリアライズド ビューを作成または削除した理由)。</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>eventType</td><td>文字列</td><td>イベントのタイプマテリアライズド ビューを作成、削除、暗号化、復号、または再キー化します。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_encrypt\_site\_extracts\_request

従来の暗号化サイトは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts

従来の暗号化ワークブックは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts\_request

従来の暗号化ワークブックは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_export\_summary\_data

`hist_export_summary_data` イベントは、サマリー データがビューからエクスポートされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetName</td><td>文字列</td><td>データがアクセスされたシートの名前。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_export\_underlying\_data

`hist_export_underlying_data` イベントは、参照元データがビューからエクスポートされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetName</td><td>文字列</td><td>データがアクセスされたシートの名前。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_hyper\_data\_update\_job

従来の Hyper データは、history\_events からジョブ イベントを更新します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (データが更新された理由)。</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが成功したか失敗したか。</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_impersonate\_user

`hist_impersonate_user` イベントは、ユーザー ID が偽装されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_increment\_datasource\_extract

`hist_increment_datasource_extract` イベントは、データ ソースの抽出が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_increment\_workbook\_extracts

`hist_increment_workbook_extracts` イベントは、ワークブックの抽出が増分更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_issue\_refresh\_token

`hist_issue_refresh_token` イベントは、更新トークンまたはパーソナル アクセス トークン (PAT) が発行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>更新トークンまたは PAT の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_lock\_site

`hist_lock_site` イベントは、サイトがロックされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_login

`hist_login` イベントは、ユーザーがサイトにサインインしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>actorExternalId</td><td>文字列</td><td>アクティブなユーザーの外部 IDこれはアクター タイプに依存する不透明な識別子です。たとえば、ユーザーのメールである可能性があります。オンデマンド アクセスを通じてコンテンツにアクセスするユーザーの識別子を表示することもできます。</td></tr><tr><td>groupNames</td><td>文字列</td><td>サインイン中にオンデマンド アクセスを持つユーザーに割り当てられたグループ名のリスト</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_login\_with\_pat

`hist_login_with_pat` イベントは、ユーザーがパーソナル アクセス トークン (PAT) を使用してサインインしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>clientId</td><td>文字列</td><td>PAT に使用されます。クライアント ID は通常、Tableau UI に表示される PAT 名です。</td></tr><tr><td>createdAt</td><td>文字列</td><td>個人用アクセス トークンが最初に作成されたときのタイムスタンプ</td></tr><tr><td>expiresAt</td><td>文字列</td><td>個人用アクセス トークンの有効期限が切れたときのタイムスタンプ</td></tr><tr><td>lastUsedAt</td><td>文字列</td><td>個人用アクセス トークンが最後に使用されたときのタイムスタンプ</td></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>PATの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_logout

`hist_logout event` は、ユーザーがサイトからログアウトしたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_move\_data\_role

`hist_move_data_role` イベントは、データの役割が新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr></tbody></table>

## hist\_move\_database

`hist_move_database` イベントは、データベースが新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>databaseLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データベースの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>name</td><td>文字列</td><td>データベースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データベース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データベース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データベースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データベースを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr></tbody></table>

## hist\_move\_datasource

`hist_move_datasource` イベントは、パブリッシュされたデータ ソースが新しいプロジェクトに移動されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_move\_flow

`hist_move_flow` イベントは、フローが新しいプロジェクトに移動されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr></tbody></table>

## hist\_move\_flow\_draft

`hist_move_flow_draft` イベントは、フローの下書きが新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_move\_metric

`hist_move_metric` イベントは、メトリクスが新しいプロジェクトに移行したときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連付けられたプロジェクトの一意の ID。</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr></tbody></table>

## hist\_move\_project

`hist_move_project` イベントは、プロジェクトが移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プロジェクトの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>name</td><td>文字列</td><td>プロジェクトの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>プロジェクト所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>プロジェクト所有者の名前</td></tr><tr><td>parentProjectLuid</td><td>文字列</td><td>親オブジェクトの LUID。最上位プロジェクトの場合、値は NULL です。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの一意の識別子</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>状態</td><td>文字列</td><td>プロジェクトの状態。既定値はアクティブです。それ以外の値は、プロジェクトが非アクティブであることを示します。</td></tr></tbody></table>

## hist\_move\_published\_connection

`hist_move_published_connection` イベントは、パブリッシュされた接続が新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>有効化済み</td><td>ブール値</td><td>このパブリッシュされた接続が使用可能になったかどうか</td></tr><tr><td>説明</td><td>文字列</td><td>パブリッシュされた接続の説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>name</td><td>文字列</td><td>パブリッシュされた接続の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>パブリッシュされた接続を所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>パブリッシュされた接続を所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連するプロジェクト</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>publishedConnectionLuid</td><td>文字列</td><td>パブリッシュされた接続の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr></tbody></table>

## hist\_move\_table

`hist_move_table` イベントは、テーブルが新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>テーブルの説明</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>name</td><td>文字列</td><td>テーブルの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>テーブル所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>テーブル所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>テーブルを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>テーブルを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>tableLuid</td><td>文字列</td><td>一意の識別子</td></tr></tbody></table>

## hist\_move\_workbook

`hist_move_workbook` イベントは、ワークブックが新しいプロジェクトに移行したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>destinationProjectLuid</td><td>文字列</td><td>移行先プロジェクトの一意の ID。</td></tr><tr><td>destinationProjectName</td><td>文字列</td><td>移行先プロジェクトの名前</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>sourceProjectLuid</td><td>文字列</td><td>移行元プロジェクトの一意の ID</td></tr><tr><td>sourceProjectName</td><td>文字列</td><td>移行元プロジェクトの名前</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_pause\_datasource\_extract\_refresh

`hist_pause_datasource_extract_refresh` イベントは、データ ソースの抽出更新が一時停止したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_pause\_workbook\_extract\_refresh

`hist_pause_workbook_extract_refresh` イベントは、ワークブックの抽出更新が一時停止したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_publish\_data\_role

`hist_publish_data_role` イベントは、データの役割がパブリッシュされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_publish\_datasource

`hist_publish_datasource` イベントは、データ ソースがサイトでパブリッシュされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_publish\_flow

`hist_publish_flow` イベントは、フローがサイトでパブリッシュされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_publish\_view

`hist_publish_view` イベントは、ビューがサイトでパブリッシュされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_publish\_workbook

`hist_publish_workbook` イベントは、ワークブックがパブリッシュされたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_redeem\_refresh\_token

`hist_redeem_refresh_token` イベントは、更新トークンまたはパーソナル アクセス トークン (PAT) が引き換えられるときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>更新トークンまたは PAT の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_refresh\_datasource\_extract

`hist_refresh_datasource_extract` イベントは、データ抽出が更新されるとログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_refresh\_workbook\_extracts

`hist_refresh_workbook_extracts`イベントは、ワークブック内の抽出が更新されるときに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_rekey\_datasource\_extracts

従来の再キー化データソースは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_rekey\_flow\_draft\_extracts

従来の再キー化フローの下書きは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_rekey\_flow\_extracts

従来の再キー化フローは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>パブリッシュごとに 1 つ増分するフロー ファイルのバージョン。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_rekey\_materialized\_views

hist\_rekey\_materialized\_views イベントは、ワークブックでマテリアライズド ビューのキーが正常に再キー化されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>アクションの詳細 (マテリアライズド ビューを作成または削除した理由)。</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>eventType</td><td>文字列</td><td>イベントのタイプマテリアライズド ビューを作成、削除、暗号化、復号、または再キー化します。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_rekey\_site\_extracts\_request

従来の再キー化サイトは、history\_events からリクエスト イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_rekey\_workbook\_extracts

従来の再キー化ワークブックは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_rename\_collection

`hist_rename_collection` イベントは、コレクションの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>collectionLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>コレクションの説明</td></tr><tr><td>formerName</td><td>文字列</td><td>コレクションの以前の名前</td></tr><tr><td>name</td><td>文字列</td><td>コレクションの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コレクションを所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コレクションを所有するユーザーの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_rename\_data\_role

`hist_rename_data_role` イベントは、データの役割の名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>formerName</td><td>文字列</td><td>データの役割の以前の名前</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_rename\_datasource

`hist_rename_datasource` ベントは、データ ソースの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>formerName</td><td>文字列</td><td>データ ソースの以前の名前</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_rename\_flow

`hist_rename_flow` イベントは、フローの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>formerName</td><td>文字列</td><td>フローの以前の名前</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_rename\_flow\_draft

`hist_rename_flow_draft` イベントは、フローの下書きの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>formerName</td><td>文字列</td><td>フローの下書きの以前の名前</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_rename\_group

`hist_rename_group` イベントは、グループの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>formerName</td><td>文字列</td><td>グループの以前の名前</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>グループの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_rename\_metric

`hist_rename_metric` イベントは、メトリクスの名前が変更されたときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>formerName</td><td>文字列</td><td>メトリクスの以前の名前</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連付けられたプロジェクトの一意の ID。</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr></tbody></table>

## hist\_rename\_published\_connection

`hist_rename_published_connection` イベントは、パブリッシュされた接続の名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>有効化済み</td><td>ブール値</td><td>このパブリッシュされた接続が使用可能になったかどうか</td></tr><tr><td>説明</td><td>文字列</td><td>パブリッシュされた接続の説明</td></tr><tr><td>formerName</td><td>文字列</td><td>パブリッシュされた接続の以前の名前</td></tr><tr><td>name</td><td>文字列</td><td>パブリッシュされた接続の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>パブリッシュされた接続を所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>パブリッシュされた接続を所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連するプロジェクト</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>publishedConnectionLuid</td><td>文字列</td><td>パブリッシュされた接続の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_rename\_workbook

`hist_rename_workbook` イベントは、ワークブックの名前が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>formerName</td><td>文字列</td><td>ワークブックの以前の名前</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_replace\_datasource\_extract

`hist_replace_datasource_extract` イベントは、データ抽出が置き換えられたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_revoke\_refresh\_token

`hist_revoke_refresh_token` イベントは、更新トークンまたはパーソナル アクセス トークン (PAT) が取り消されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>refreshTokenGuid</td><td>文字列</td><td>更新トークンまたは PAT の一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_run\_flow

`hist_run_flow` イベントは、フローが手動で実行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_run\_flow\_scheduled

`hist_run_flow_scheduled` イベントは、フローがスケジュールから実行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr></tbody></table>

## hist\_save\_flow

`hist_save_flow` イベントは、フローが保存されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_save\_flow\_draft

`hist_save_flow_draft` イベントは、フローの下書きが保存されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_send\_data\_driven\_alert\_email

`hist_send_data_driven_alert_email` イベントは、データに基づいたアラート メールまたは通知が正常に送信されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_send\_failing\_data\_alert\_email

`hist_send_failing_data_alert_email` イベントは、データに基づくアラート メールまたは通知が失敗したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_send\_refresh\_pre\_pause\_email\_for\_content

`hist_send_refresh_pre_pause_email_for_content` イベントは、更新一時停止前のメールが送信されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentLuid</td><td>文字列</td><td>更新一時停止前のメールが送信されたコンテンツ アイテムの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>更新一時停止前のメールが送信されたコンテンツ アイテムの名前</td></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コンテンツ所有者の LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コンテンツ所有者の名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_view

`hist_send_subscription_email_for_view event` は、ビューのサブスクリプション メールが正常に送信されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの UUID。REST API で使用されます。</td></tr><tr><td>scheduleName</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_workbook

`hist_send_subscription_email_for_workbook` イベントは、ワークブックのサブスクリプション メールが正常に送信されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの UUID。REST API で使用されます。</td></tr><tr><td>scheduleName</td><td>文字列</td><td>スケジュールに名前を付けることができます。名前は、このフィールドに格納されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_send\_suspended\_data\_alert\_email

`hist_send_suspended_data_alert_email` イベントは、データに基づくアラートが一時停止したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>caption</td><td>文字列</td><td>ワークブックの定義に基づいてワークシート用に構成された説明フレーズ</td></tr><tr><td>説明</td><td>文字列</td><td>ビューの説明</td></tr><tr><td>fields</td><td>文字列</td><td>ワークブック .twb ファイルから抽出されたフィールドの一覧</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ビューが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>index</td><td>整数</td><td>各ビューには、そのワークブックに属するビュー全体で一意のインデックスが含まれています。</td></tr><tr><td>name</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ビュー所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>ビュー所有者の名前</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ビューを一意に識別し、URL でビューを参照するときに使用されます。値は、ビュー名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>ビューのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>sheetId</td><td>文字列</td><td>ワークシートの ID</td></tr><tr><td>sheettype</td><td>文字列</td><td>ワークシートの種類ストーリー、ダッシュボード、またはビューのいずれか</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>title</td><td>文字列</td><td>ワークブック .twb ファイルのワークシート タイトル</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ビューを含むワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ビューを含むワークブックの名前</td></tr></tbody></table>

## hist\_suspend\_site

`hist_suspend_site` イベントは、サイトが一時停止されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_update\_collection

`hist_update_collection` イベントは、コレクションが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>collectionLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>コレクションの説明</td></tr><tr><td>name</td><td>文字列</td><td>コレクションの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>コレクションを所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>コレクションを所有するユーザーの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_update\_column

`hist_update_column` イベントは、列が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>columnLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>列の説明</td></tr><tr><td>name</td><td>文字列</td><td>列の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>列を所有するユーザーの一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>列を所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>列を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>列を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_update\_data\_quality\_indicator

`hist_update_data_quality_indicator` イベントは、データ品質指標が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataQualityIndicatorLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>dataQualityType</td><td>文字列</td><td>データ品質指標のタイプ</td></tr><tr><td>isActive</td><td>ブール値</td><td>データ品質指標がアクティブかどうかを示します</td></tr><tr><td>isSevere</td><td>ブール値</td><td>データ品質指標が深刻かどうかを示します</td></tr><tr><td>message</td><td>文字列</td><td>データ品質フィルターのメッセージ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userDisplayName</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>データ品質指標を作成または変更したユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_data\_role

`hist_update_data_role` イベントは、データの役割が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>dataRoleLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データの役割の説明</td></tr><tr><td>name</td><td>文字列</td><td>データの役割の名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データの役割の所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データの役割の所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データの役割を含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データの役割を含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_update\_database

`hist_update_database` イベントは、データベースが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>databaseLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データベースの説明</td></tr><tr><td>name</td><td>文字列</td><td>データベースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データベース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データベース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データベースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データベースを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr></tbody></table>

## hist\_update\_datasource

`hist_update_datasource` イベントは、データ ソースが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_update\_datasource\_task

`hist_update_datasource_task` イベントは、データ ソース関連のタスクが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_update\_datasource\_trigger

`hist_update_datasource_trigger` イベントは、データ ソースが更新された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>データ ソースの LUID</td></tr><tr><td>description</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者のユーザー LUID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの LUID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースがパブリッシュされたプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_update\_flow

`hist_update_flow` イベントは、フローが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_update\_flow\_draft

`hist_update_flow_draft` イベントは、フローの下書きが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>createdAt</td><td>文字列</td><td>レコード作成時のタイムスタンプ</td></tr><tr><td>flowDraftLuid</td><td>文字列</td><td>フローの下書きの一意の ID</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID。パブリッシュされたフローにフローの下書きが接続されていない場合、値は NULL になります。</td></tr><tr><td>name</td><td>文字列</td><td>フローの下書きの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>フローの下書きの所有者の一意の ID。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>ownerName</td><td>文字列</td><td>フローの下書きの所有者の名前。フローの下書きの所有者はフローの所有者と異なる場合があります。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>フローの下書きを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>フローの下書きを含むプロジェクトの名前</td></tr><tr><td>publishedAt</td><td>文字列</td><td>フローの下書きが最後にパブリッシュされたときのタイムスタンプ</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>long</td><td>フローの下書きのサイズ (バイト単位)</td></tr><tr><td>updatedAt</td><td>文字列</td><td>レコードの最終更新時のタイムスタンプ</td></tr></tbody></table>

## hist\_update\_flow\_task

`hist_update_flow_task` イベントは、フローの更新のタスクが実行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_update\_flow\_trigger

`hist_update_flow_trigger` イベントは、フローが更新された原因を特定します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>文字列</td><td>フロー ファイルのバージョンパブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>説明</td><td>文字列</td><td>フローの説明</td></tr><tr><td>flowLuid</td><td>文字列</td><td>フローの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>フローの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>フローのサイズ (バイト単位)</td></tr></tbody></table>

## hist\_update\_linked\_task

`hist_update_linked_task` イベントは、リンクされた更新のタスクが実行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_update\_metric

`hist_update_metric` イベントは、メトリクスが更新されたときにログに記録されます。

**注:** Tableau の従来のメトリクス機能は、2024 年 2 月に廃止されました。その結果、このイベントでは、ユーザーによるサイトのメトリクスの操作が記録されなくなりました。詳細については、「[メトリクスのセットアップ](https://help.tableau.com/current/online/ja-jp/metrics_admin.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>customizedViewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr><tr><td>説明</td><td>文字列</td><td>メトリクスの説明</td></tr><tr><td>metricLuid</td><td>文字列</td><td>メトリクスの一意の ID</td></tr><tr><td>name</td><td>文字列</td><td>メトリクスの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>関連付けられたプロジェクトの一意の ID。</td></tr><tr><td>projectName</td><td>文字列</td><td>関連付けられたプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>suspendState</td><td>整数</td><td>メトリクスの状態値が 0 = 一時停止されていない、1 = 自動一時停止、3 = 手動で一時停止されている</td></tr><tr><td>viewLuid</td><td>文字列</td><td>メトリクスがデータをクエリするビュー</td></tr></tbody></table>

## hist\_update\_project

`hist_update_project` イベントは、プロジェクトが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プロジェクトの説明</td></tr><tr><td>name</td><td>文字列</td><td>プロジェクトの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>プロジェクト所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>プロジェクト所有者の名前</td></tr><tr><td>parentProjectLuid</td><td>文字列</td><td>親オブジェクトの LUID。最上位プロジェクトの場合、値は NULL です。</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの一意の識別子</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>文字列</td><td>プロジェクトの状態。既定値はアクティブです。それ以外の値は、プロジェクトが非アクティブであることを示します。</td></tr></tbody></table>

## hist\_update\_schedule

`hist_update_schedule` イベントは、スケジュールが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>スケジュールがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>このスケジュールが実行される月の日付を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。月の日付と整数は、1 日 = 1、2 日 = 10、3 日 = 100、4 日 = 1000、5 日 = 10000 のように対応します。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>このスケジュールが実行される曜日を示します。情報は特定の整数で符号化されます。情報を解釈するには、整数を 2 進数に変換します。曜日と整数は、日曜日 = 1、月曜日 = 10、火曜日 = 100、水曜日 = 1000、木曜日 = 10000、金曜日 = 100000、土曜日 = 1000000 のように対応します。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定された schedule_type 期間が開始した後の経過分数。スケジュールがいつトリガーを停止すべきかを示します。</td></tr><tr><td>endScheduleAt</td><td>文字列</td><td>スケジュールがトリガーを停止するときのタイムスタンプ</td></tr><tr><td>isSerial</td><td>ブール値</td><td>スケジュールが連続的に実行されるかどうかを示します</td></tr><tr><td>minuteInterval</td><td>整数</td><td>スケジュールがトリガーされると、スケジュールは schedule_type、end_at_minut、または end_schedule_at に従って、終了するまでこの間隔で繰り返されます。</td></tr><tr><td>name</td><td>文字列</td><td>スケジュールの名前</td></tr><tr><td>priority</td><td>整数</td><td>優先度は 1 ～ 100 の間で指定でき、値が小さいほど優先度が高いことを示します。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>スケジュールの一意の ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>スケジュールのタイプ。値が 0 = 毎時間、1 = 毎日、2 = 毎週、3 = 毎月</td></tr><tr><td>scheduledAction</td><td>整数</td><td>スケジュールされたアクションのカテゴリ。値が 0 = 抽出、1 = サブスクリプション</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>startAtMinute</td><td>整数</td><td>Schedule_type ごとのスケジュールされた開始時刻からの経過分数。たとえば、毎日のスケジュールの場合は、午前 0 時からの経過分数であり、毎時間のスケジュールの場合は、毎時からの経過分数です。</td></tr></tbody></table>

## hist\_update\_site

`hist_update_site` イベントは、サイトが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>name</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>siteEventLuid</td><td>文字列</td><td>イベントの影響を受けるサイトの一意の ID</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>urlNamespace</td><td>文字列</td><td>サイトをターゲットにする URL の構築に使用される文字列</td></tr></tbody></table>

## hist\_update\_system\_user\_email

`hist_update_system_user_email` イベントは、システム ユーザーのメールが変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>formerEmail</td><td>文字列</td><td>ユーザーの以前のメール アドレス。</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_system\_user\_force\_password\_update

`hist_update_system_user_force_password_update` イベントは、パスワードの更新を強制する呼び出しが正常に行われたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_system\_user\_image

`hist_update_system_user_image` イベントは、システム ユーザーのプロフィールの画像が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_system\_user\_name

`hist_update_system_user_name` イベントは、システム ユーザーの名前が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>formerName</td><td>文字列</td><td>以前のフレンドリーなユーザー名。</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_system\_user\_password

`hist_update_system_user_password` イベントは、システム ユーザーのパスワードが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_system\_user\_reset\_login\_rate\_limiting

`hist_update_system_user_reset_login_rate_limiting` イベントは、ログイン レートの制限値をリセットする呼び出しが正常に行われたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_table

`hist_update_table` イベントは、テーブルが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>テーブルの説明</td></tr><tr><td>name</td><td>文字列</td><td>テーブルの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>テーブル所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>テーブル所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>テーブルを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>テーブルを含むプロジェクトの名前</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>tableLuid</td><td>文字列</td><td>一意の識別子</td></tr></tbody></table>

## hist\_update\_task\_state

`hist_update_task_state` イベントは、タスクの状態が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_update\_user\_site\_role

`hist_update_user_site_role` イベントは、ユーザーのサイト ロールが変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>ユーザーのメール アドレス</td></tr><tr><td>name</td><td>文字列</td><td>ユーザーの名前</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>ユーザーがサイト管理者であるかどうかを示します。値が 5 = サイト管理者、0 = サイト管理者でない</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの一意の ID</td></tr></tbody></table>

## hist\_update\_workbook

`hist_update_workbook` イベントは、ワークブックが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_update\_workbook\_task

`hist_update_workbook_task` イベントは、ワークブックの更新タスクが実行されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>active</td><td>ブール値</td><td>タスクがアクティブかどうかを示します。False に設定すると、スケジュールがトリガーされてもタスクは実行されません。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>タスクが失敗した回数</td></tr><tr><td>creatorLuid</td><td>文字列</td><td>タスクを作成したユーザーのユーザー ID</td></tr><tr><td>creatorName</td><td>文字列</td><td>タスクを作成したユーザーの名前</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>タスクがキューに入っていた時間 (秒単位)。過去のキュー時間の差を比較するために使用されます。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>タスク開始後の実行時間 (秒単位)。過去の実行時間の差を比較するために使用されます。</td></tr><tr><td>lastSuccessCompletedAt</td><td>文字列</td><td>最後に正常に完了したタスクのタイムスタンプ</td></tr><tr><td>objLuid</td><td>文字列</td><td>オブジェクトの一意の ID。ワークブックまたはデータ ソース テーブルのプライマリ キーとして使用されます。</td></tr><tr><td>objName</td><td>文字列</td><td>オブジェクトの名前。objLuid とともに使用されます。</td></tr><tr><td>objType</td><td>文字列</td><td>オブジェクトのタイプ。ワークブックまたはデータ ソース。objLuid とともに使用されます。</td></tr><tr><td>priority</td><td>整数</td><td>タスクの優先度。10 (既定) ～ 0 (最高) の範囲。優先度の高いジョブほど早く処理されます。</td></tr><tr><td>scheduleLuid</td><td>文字列</td><td>関連付けられたスケジュールの一意の ID。タスクはスケジュールされた開始時刻に実行されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>状態</td><td>整数</td><td>タスクの状態。値が 0 = アクティブ、1 = 一時停止、2 = 無効</td></tr><tr><td>subtitle</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>taskLuid</td><td>文字列</td><td>タスクの UUIDREST APIで使用されます。</td></tr><tr><td>title</td><td>文字列</td><td>タスクに関する追加情報を提供します</td></tr><tr><td>type</td><td>文字列</td><td>タスクのタイプ。抽出、サブスクリプション、フロー、暗号化、またはシステムのいずれか。</td></tr></tbody></table>

## hist\_upgrade\_datasource\_extract\_storage

従来のアップグレード データ ソースは、history\_events からストレージ イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_upgrade\_datasource\_tde\_extract

従来のアップグレード データ ソースは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>certificationNote</td><td>文字列</td><td>データ ソースの認証ステータスの理由</td></tr><tr><td>datasourceLuid</td><td>文字列</td><td>一意の識別子</td></tr><tr><td>説明</td><td>文字列</td><td>データ ソースの説明</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>isCertified</td><td>ブール値</td><td>データ ソースが認証されているかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>name</td><td>文字列</td><td>データ ソースの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>データ ソース所有者の一意の ID</td></tr><tr><td>ownerName</td><td>文字列</td><td>データ ソース所有者の名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>データ ソースを含むプロジェクトの一意の ID</td></tr><tr><td>projectName</td><td>文字列</td><td>データ ソースを含むプロジェクトの名前</td></tr><tr><td>remoteQueryAgentName</td><td>文字列</td><td>データ ソースが使用するリモート クエリ エージェント名</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>データ ソースを一意に識別し、URL でデータ ソースを参照するときに使用されます。値は、データ ソース名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>データ ソースのリビジョン番号1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>データ ソースのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>ブール値</td><td>データ ソースがリモート クエリ エージェントを使用するかどうかを示します</td></tr></tbody></table>

## hist\_upgrade\_workbook\_extract\_storage

従来のアップグレード ワークブックは、history\_events からストレージ イベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## hist\_upgrade\_workbook\_tde\_extract

従来のアップグレード ワークブックは、history\_events からイベントを抽出します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentVersion</td><td>整数</td><td>ワークブックのバージョン番号。パブリッシュするたびに 1 ずつ増加します。</td></tr><tr><td>dataEngineExtracts</td><td>ブール値</td><td>このワークブックに関連付けられたデータ エンジン抽出があるかどうかを示します</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>既定で表示されるビューを示します</td></tr><tr><td>details</td><td>文字列</td><td>メッセージの文字列</td></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>documentVersion</td><td>文字列</td><td>ドキュメントの説明のバージョン番号。説明はワークブックを保存するときに入力されます。</td></tr><tr><td>extractsIncrementedAt</td><td>文字列</td><td>最後に増分抽出更新されたときのタイムスタンプ</td></tr><tr><td>extractsRefreshedAt</td><td>文字列</td><td>最後に抽出更新されたときのタイムスタンプ</td></tr><tr><td>firstPublishedAt</td><td>文字列</td><td>ワークブックが最初にパブリッシュされたときのタイムスタンプビューを含むワークブックをもう一度パブリッシュしても、値は変更されません。</td></tr><tr><td>incrementableExtracts</td><td>ブール値</td><td>増分抽出更新を実行できるかどうかを示します</td></tr><tr><td>isFailure</td><td>ブール値</td><td>アクションが失敗したかどうかを示します</td></tr><tr><td>isPrivate</td><td>ブール値</td><td>ワークブックがプライベートかどうかを示します。値が True = プライベート、NULL または False = プライベートではない</td></tr><tr><td>lastPublishedAt</td><td>文字列</td><td>Web 作成中にワークブックが最後にパブリッシュまたは保存されたときのタイムスタンプ。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は NULL になります。</td></tr><tr><td>modifiedByUserLuid</td><td>文字列</td><td>Web 作成中にワークブックを最後に変更してパブリッシュしたユーザー、またはワークブックを保存したユーザー。この列が存在する前に最後にパブリッシュされたワークブックの場合、値は owner_id と同じになります。</td></tr><tr><td>name</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>ownerLuid</td><td>文字列</td><td>ワークブック所有者の一意の ID。外部キーとして使用されます。</td></tr><tr><td>ownerName</td><td>文字列</td><td>ワークブックを所有するユーザーの名前</td></tr><tr><td>projectLuid</td><td>文字列</td><td>ワークブックを含むプロジェクトの一意の ID。外部キーとして使用されます。</td></tr><tr><td>projectName</td><td>文字列</td><td>ワークブックを含むプロジェクトの名前</td></tr><tr><td>publishedAllSheets</td><td>ブール値</td><td>ワークブック内のすべてのシートがパブリッシュされたかどうかを示します。値が True = すべてのシートがパブリッシュされている、False = 1 つ以上のシートがパブリッシュされていない</td></tr><tr><td>refreshableExtracts</td><td>ブール値</td><td>ワークブック内の抽出が更新可能かどうかを示します</td></tr><tr><td>repositoryUrl</td><td>文字列</td><td>ワークブックを一意に識別し、URL でワークブックを参照するときに使用されます。値は、ワークブック名の ASCII 文字から派生します。</td></tr><tr><td>revision</td><td>文字列</td><td>リビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr><tr><td>siteName</td><td>文字列</td><td>Tableau サイトの名前</td></tr><tr><td>size</td><td>整数</td><td>ワークブックのサイズ (バイト単位)</td></tr><tr><td>taskLuid</td><td>文字列</td><td>関連タスクの LUID</td></tr><tr><td>thumbUserLuid</td><td>文字列</td><td>サムネイル画像を生成するユーザーの一意の ID。指定されていない場合は NULL。</td></tr><tr><td>viewCount</td><td>整数</td><td>ワークブックに関連付けられているビューの数をカウントします</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの一意の ID</td></tr></tbody></table>

## login\_authentication

`login_authentication` イベントでは、認証イベント (既定、SAML、OIDC、Tableau with MFA など) が記録されます。

**注:** ログイン試行の失敗は通常、Tableau に到達する前に認証プロバイダーによって記録されます。それらを調査するには、お使いのプロバイダーのログを確認してください。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>acceptLanguage</td>
                                    <td>文字列</td>
                                    <td>The browser <code>Accept-Language</code> request HTTP header</td>
                                </tr>
                                <tr>
                                    <td>logRecordType</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>イベントに関連付けられたレコード タイプ (検証または認証)。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>loginKey</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>一意のログイン追跡値。ユーザー アクティビティを認証イベントに関連付けるために使用されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>loginType</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ログインに使用される認証タイプ (DEFAULT、SAML、OIDC、TABID_WITH_MFA のいずれか)。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>loginUrl</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ユーザーがログイン要求を送信した先の URL (プロトコル、ホスト名、該当する場合はサイト パス プレフィックスを含む)。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>reason</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ログインに失敗した場合の失敗理由</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>sourceIp</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ログイン要求の送信元 IP。<a href="https://en.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> または webRTC を使用して、クライアントの発信元 IP アドレスを識別します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>status</td>
                                    <td>文字列</td>
                                    <td>認証結果 (成功または失敗)。</td>
                                </tr>
                                <tr>
                                    <td>tenantId</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>テナントまたは組織の ID</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>timestamp</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>イベントのタイムスタンプ</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>userAgent</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>ログインを開始したエージェントまたはブラウザーの名前</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>userId</td>
                                    <td>文字列</td>
                                    <td>ユーザーの ID</td>
                                </tr>
                                <tr>
                                    <td>userType</td>
                                    <td>文字列</td>
                                    <td>ユーザー インターフェイスまたは API を介して Tableau にアクセスするユーザーのタイプ。</td>
                                </tr>
                                <tr>
                                    <td>username</td>
                                    <td>文字列</td>
                                    <td>ログインに使用するユーザー名</td>
                                </tr>
                                <tr>
                                    <td>uuid</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>リクエストの一意の ID</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## login\_with\_jwt

`login_with_jwt` イベントは、ユーザーが JSON Web トークン (JWT) を使用してサインインしたときにログに記録されます。このイベントを監査するときは、 `type` 属性を使用して、統合アクセス トークン JWT と接続済みアプリのサインイン試行を区別してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>actorExternalId</td><td>文字列</td><td>アクティブなユーザーの外部 IDこれはアクター タイプに依存する不透明な識別子です。たとえば、ユーザーのメールである可能性があります。</td></tr><tr><td>configId</td><td>文字列</td><td>認証に使用される JWT 構成 ID</td></tr><tr><td>expiresAt</td><td>文字列</td><td>JWT 有効期限 (exp) のクレーム値</td></tr><tr><td>issuedAt</td><td>文字列</td><td>JWT 発行日時 (iat) のクレーム値</td></tr><tr><td>jti</td><td>文字列</td><td>JWT ID のクレーム。トークンの追跡と監査に使用されます。</td></tr><tr><td>jwtIssuer</td><td>文字列</td><td>JWT 発行者 (iss) のクレーム</td></tr><tr><td>scope</td><td>文字列</td><td>承認に使用される JWT スコープのクレーム</td></tr><tr><td>sessionId</td><td>文字列</td><td>JWT ログインが成功した後に作成されたセッションの ID。初期ログインに関連する追加イベントの追跡に使用されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>JSON ログインが行われたサイトの名前</td></tr><tr><td>sourceIp</td><td>文字列</td><td>JWT ログインを開始したクライアントの IP アドレス</td></tr><tr><td>type</td><td>文字列</td><td>ログインに使用される JWT のタイプ。統合アクセス トークン JWT の場合は <code>UAT JWT</code>、Tableau 接続済みアプリの構成に対して検証された JWT の場合は <code>Connected Apps</code>。</td></tr><tr><td>userAgent</td><td>文字列</td><td>ログインを開始したエージェントまたはブラウザーの名前</td></tr></tbody></table>

## login\_verification

`login_verification` イベントは、MFA 認証タイプを使用した Tableau の MFA 検証イベントをログに記録します。

<table class="simple-table" style="max-width: 100%;">
                            <colgroup><col style="width: 20%;">
                            <col style="width: 10%;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>属性名</th>
                                    <th>タイプ</th>
                                    <th>説明</th>
                                </tr>
                                <tr>
                                    <td>acceptLanguage</td>
                                    <td>文字列</td>
                                    <td>The browser <code>Accept-Language</code> request HTTP header</td>
                                </tr>
                                <tr>
                                    <td>flow</td>
                                    <td>文字列</td>
                                    <td>ログイン、SSH、パーミッションの変更など、検証を必要とするユーザー ワークフロー。</td>
                                </tr>
                                <tr>
                                    <td>logRecordType</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>イベントに関連付けられたレコード タイプ (検証または認証)。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>loginKey</td>
                                    <td>文字列</td>
                                    <td>一意のログイン追跡値。ユーザー アクティビティを検証イベントに関連付けるために使用されます。</td>
                                </tr>
                                <tr>
                                    <td>reason</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>成功または失敗の理由 (ユーザー承認、応答なし、無効なパスコードなど)。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>sourceIp</td>
                                    <td>文字列</td>
                                    <td>
                                        <p>認証デバイスの IP アドレス。<a href="https://en.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> または webRTC を使用して、クライアントの発信元 IP アドレスを識別します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>status</td>
                                    <td>文字列</td>
                                    <td>検証結果 (成功または失敗)。</td>
                                </tr>
                                <tr>
                                    <td>tenantId</td>
                                    <td>文字列</td>
                                    <td>テナントまたは組織の ID</td>
                                </tr>
                                <tr>
                                    <td>timestamp</td>
                                    <td>文字列</td>
                                    <td>イベントのタイムスタンプ</td>
                                </tr>
                                <tr>
                                    <td>userAgent</td>
                                    <td>文字列</td>
                                    <td>ログインを開始したエージェントまたはブラウザーの名前</td>
                                </tr>
                                <tr>
                                    <td>userId</td>
                                    <td>文字列</td>
                                    <td>ユーザーの ID</td>
                                </tr>
                                <tr>
                                    <td>userType</td>
                                    <td>文字列</td>
                                    <td>ユーザー インターフェイスまたは API を介して Tableau にアクセスするユーザーのタイプ。</td>
                                </tr>
                                <tr>
                                    <td>username</td>
                                    <td>文字列</td>
                                    <td>ログインに使用するユーザー名</td>
                                </tr>
                                <tr>
                                    <td>uuid</td>
                                    <td>文字列</td>
                                    <td>リクエストの一意の ID</td>
                                </tr>
                                <tr>
                                    <td>verificationMethod</td>
                                    <td>文字列</td>
                                    <td>オーセンティケーター アプリ、セキュリティ キー、組み込みオーセンティケーターなど、使用される検証方法。</td>
                                </tr>
                            </tbody>
                        </table>

## metric\_subscription\_change

`metric_subscription_change` イベントは、ユーザーが Pulse メトリクスのサブスクリプションを追加または削除したときに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>actorGroupLuid</td><td>文字列</td><td>メトリクスをフォローまたはフォロー解除したグループのグループ LUID。ユーザーが、範囲が指定されているメトリクスを変更すると、<code>actorGroupLuid</code> 値は空になり、<code>actorUserLuid</code> が代わりに入力されます。</td></tr><tr><td>scopedMetricId</td><td>文字列</td><td>サブスクリプションが変更されている範囲指定されたメトリクスの ID</td></tr><tr><td>subscriptionOperation</td><td>文字列</td><td>サブスクリプション操作 (「メトリクスのフォロー」または「メトリクスのフォロー解除」など)</td></tr></tbody></table>

## move\_content

`move_content` イベントは、プロジェクト間でワークブックを移動させるなど、コンテンツを移動したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>所有者が変更されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>所有者が変更されたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>所有者が変更されたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>データ ソース、ワークブック、ビューなどのコンテンツ タイプ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>newContainerLuid</td><td>文字列</td><td>新しいコンテナーの LUID</td></tr><tr><td>newContainerType</td><td>文字列</td><td>新しいコンテナー タイプ (プロジェクトなど)</td></tr><tr><td>oldContainerLuid</td><td>文字列</td><td>以前のコンテナーの LUID</td></tr><tr><td>oldContainerType</td><td>文字列</td><td>プロジェクトなどの以前のコンテナー タイプ</td></tr></tbody></table>

## oauth\_settings\_change

`oauth_settings_change` イベントは、\[全般\] タブで OAuth クライアント レジストリ設定が更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>clientId</td><td>文字列</td><td>データ プロバイダーに登録されているクライアント ID</td></tr><tr><td>connectionType</td><td>文字列</td><td>接続タイプ</td></tr><tr><td>errorCode</td><td>文字列</td><td>OAuth 設定を変更したときに生成されるエラー コード</td></tr><tr><td>openAuthInstanceUrl</td><td>文字列</td><td>OAuth インスタンス URL</td></tr><tr><td>openAuthProvider</td><td>文字列</td><td>OAuth プロバイダー</td></tr><tr><td>operationType</td><td>文字列</td><td>操作のタイプ。作成または削除のいずれか。</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2024.3.0 など)。</td></tr><tr><td>uploadedFile</td><td>文字列</td><td>OAuth 設定を変更するためにアップロードされたファイルの名前</td></tr></tbody></table>

## platform\_configuration\_change

The `platform_configuration_change` event occurs when the outbound connection allowlist for Tableau Prep endpoints is updated.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>errorCode</td><td>文字列</td><td>Tableau Prep 設定を変更したときに生成されるエラー コード</td></tr><tr><td>newSettingValue</td><td>文字列</td><td>許可リスト エンドポイントの新しい値を説明する構造化された JSON 文字列</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2024.3.0 など)。</td></tr><tr><td>previousSettingValue</td><td>文字列</td><td>許可リスト エンドポイントの以前の値を説明する構造化された JSON 文字列</td></tr><tr><td>settingIdentifier</td><td>文字列</td><td>この機能の設定識別子 (例: <code>prep_endpoint_control</code>)</td></tr><tr><td>siteName</td><td>文字列</td><td>操作が発生したサイトの名前</td></tr><tr><td>userAgent</td><td>文字列</td><td><code>actorUser</code> が変更を行うために使用するクライアント ソフトウェア</td></tr></tbody></table>

## platform\_settings\_change

`platform_settings_change` イベントは、\[設定\] ページでセキュリティとアクセスの構成が変更されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>errorCode</td><td>文字列</td><td>構成設定を変更したときに生成されるエラー コード</td></tr><tr><td>ipAddress</td><td>文字列</td><td>リクエストを開始したマシンの IP アドレス</td></tr><tr><td>isSecretUpdated</td><td>ブール</td><td>シークレットが更新されたかどうかを示します。実際のシークレット値は記録されません。この属性を使えば、管理者は、システム機能に影響を与える変更や、スケジュールされたシークレットのローテーションを適切に実行するための変更など、組織内で行われた変更を簡単に追跡できます。</td></tr><tr><td>newSettingsValue</td><td>文字列</td><td>新しい設定値</td></tr><tr><td>oldSettingsValue</td><td>文字列</td><td>以前の設定値</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2024.3.0 など)。</td></tr><tr><td>settingDescription</td><td>文字列</td><td>影響を受ける設定の説明</td></tr><tr><td>settingIdentifier</td><td>文字列</td><td>この機能の設定識別子 (例: <code>prep_endpoint_control</code>)</td></tr><tr><td>siteName</td><td>文字列</td><td>操作が発生したサイトの名前</td></tr><tr><td>tenantName</td><td>文字列</td><td>操作が行われたテナントの名前</td></tr><tr><td>userAgent</td><td>文字列</td><td><code>actorUser</code> が変更を行うために使用するクライアント ソフトウェア</td></tr></tbody></table>

## prep\_flowruns

The `prep_flowruns` event occurs when flow runs from the Tableau Flow Processor are recorded.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>connectionEndpoints</td><td>文字列</td><td>Tableau Prep フロー実行の入力エンドポイントと出力エンドポイントのリスト</td></tr><tr><td>errorCode</td><td>文字列</td><td>Tableau Prep 設定を変更したときに生成されるエラー コード</td></tr><tr><td>flowId</td><td>文字列</td><td>Tableau Prep フローの ID</td></tr><tr><td>flowName</td><td>文字列</td><td>Tableau Prep フローの名前</td></tr><tr><td>flowOwnerId</td><td>整数</td><td>フローを作成するユーザーの ID</td></tr><tr><td>flowRunLuid</td><td>文字列</td><td>Tableau Prep フロー実行の LUID</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2024.3.0 など)。</td></tr><tr><td>userName</td><td>文字列</td><td>ユーザーのユーザー名</td></tr></tbody></table>

## project\_lock\_unlock

`project_lock_unlock` イベントは、プロジェクトのパーミッションがロックされたとき、またはロックが解除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>controllingProjectLuid</td><td>文字列</td><td>ネストされたプロジェクトのパーミッションを制御するプロジェクトの LUID</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの LUID</td></tr><tr><td>projectOperation</td><td>文字列</td><td>プロジェクト操作: ロックまたはロック解除</td></tr></tbody></table>

## restore\_content

`restore_content` イベントは、コンテンツがごみ箱から復元されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>復元されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>復元されたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>復元されたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>アーカイブされたコンテンツのタイプ</td></tr><tr><td>isError</td><td>ブール</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## set\_permissions

`set_permissions` イベントは、コンテンツ アイテムのパーミッション ルールが作成または更新されたとき (通常は \[パーミッション\] ダイアログで変更を保存したとき) にログに記録されます。パーミッション ルールを削除した場合もこのイベントとしてログに記録され、`permissionType` は `unspecified` になります。

<table class="simple-table" style="max-width: 100%;">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 10%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>属性名</th>
                                <th>タイプ</th>
                                <th>説明</th>
                            </tr>
                            <tr>
                                <td>authorizableType</td>
                                <td>文字列</td>
                                <td>
                                    <p>パーミッションが変更されたコンテンツのタイプ (プロジェクトやワークブックなど)</p>
                                </td>
                            </tr>
                            <tr>
                                <td>capabilityId</td>
                                <td>整数</td>
                                <td>機能の ID機能とは、特定のコンテンツに対するあるアクション (表示、フィルター、ダウンロード、削除など) を実行する能力のことです。</td>
                            </tr>
                            <tr>
                                <td>capabilityValue</td>
                                <td>文字列</td>
                                <td>機能の説明</td>
                            </tr>
                            <tr>
                                <td>contentId</td>
                                <td>整数</td>
                                <td>パーミッションが設定されたコンテンツの ID</td>
                            </tr>
                            <tr>
                                <td>contentLuid</td>
                                <td>文字列</td>
                                <td>コンテンツ アイテムの LUID</td>
                            </tr>
                            <tr>
                                <td>contentName</td>
                                <td>文字列</td>
                                <td>パーミッションが設定されたコンテンツの名前</td>
                            </tr>
                            <tr>
                                <td>granteeId</td>
                                <td>整数</td>
                                <td>被付与者の ID</td>
                            </tr>
                            <tr>
                                <td>granteeLuid</td>
                                <td>文字列</td>
                                <td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td>
                            </tr>
                            <tr>
                                <td>granteeType</td>
                                <td>文字列</td>
                                <td>被付与者のタイプ: ユーザーまたはグループ</td>
                            </tr>
                            <tr>
                                <td>granteeValue</td>
                                <td>文字列</td>
                                <td>'ユーザー許可' または ‘グループ許可’ など、設定されたパーミッションの値</td>
                            </tr>
                            <tr>
                                <td>isError</td>
                                <td>ブール値</td>
                                <td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td>
                            </tr>
                            <tr>
                                <td>permissionType</td>
                                <td>文字列</td>
                                <td>パーミッションのタイプ。値が <code>explicit</code> の場合、[許可] または [拒否] のルールが設定されたことを意味します。<code>unspecified</code> の値は、ルールが削除されたか、[継承] に設定されたことを意味します。</td>
                            </tr>
                        </tbody>
                    </table>

## site\_storage\_usage

`site_storage_usage` イベントは、サイトの合計ストレージ容量 (バイト単位)、使用されたストレージの量、および消費された合計量の割合をログに記録します。管理者はこのデータを使用して、ストレージの消費量を率先して監視し、サイトのストレージ制限に達する前に対策を講じることができます。

**注:** このイベント タイプの部分的なデータのみを API で使用できます。完全なイベント ログを表示するには、\[アクティビティ ログ\] を設定して、ログ データを分析用に Amazon S3 バケットに送信します。詳細については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 10%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>属性名</th>
                                <th>タイプ</th>
                                <th>説明</th>
                            </tr>
                            <tr>
                                <td>actorUsername</td>
                                <td>文字列</td>
                                <td>
                                    <p>イベントを開始するアクションを実行したユーザーのユーザー名</p>
                                </td>
                            </tr>
                            <tr>
                                <td>initiatingUsername</td>
                                <td>文字列</td>
                                <td>開始ユーザーのユーザー名</td>
                            </tr>
                            <tr>
                                <td>isError</td>
                                <td>ブール値</td>
                                <td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td>
                            </tr>
                            <tr>
                                <td>totalPercentageStorageQuotaUsed</td>
                                <td>float</td>
                                <td>ストレージ使用量の合計パーセンテージ</td>
                            </tr>
                            <tr>
                                <td>totalStorageQuotaLimit</td>
                                <td>long</td>
                                <td>合計ストレージ容量 (バイト単位)</td>
                            </tr>
                            <tr>
                                <td>totalStorageQuotaUsed</td>
                                <td>long</td>
                                <td>使用済み合計ストレージ (バイト単位)</td>
                            </tr>
                        </tbody>
                    </table>

## tabgpt\_registration\_event

`tabgpt_registration_event` は、Tableau Agent の設定変更を記録します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>domain</td><td>文字列</td><td>Salesforce org のドメイン</td></tr><tr><td>errorCode</td><td>文字列</td><td>Tableau Agent の 設定を変更したときに生成されるエラー コード</td></tr><tr><td>instanceName</td><td>文字列</td><td>Salesforce org のインスタンス名</td></tr><tr><td>operationType</td><td>文字列</td><td>操作のタイプ。作成または削除のいずれか。</td></tr><tr><td>orgId</td><td>文字列</td><td>登録用の Salesforce 組織 ID</td></tr><tr><td>platform</td><td>文字列</td><td>Tableau Cloud など、変更が記録されるプラットフォーム。</td></tr><tr><td>platformVersion</td><td>文字列</td><td>プラットフォームのバージョン (2025.1.0 など)。</td></tr><tr><td>ポッド</td><td>文字列</td><td>アクションが実行される Tableau ポッドの名前 (10ay など)。</td></tr><tr><td>siteName</td><td>文字列</td><td>操作が行われたサイトの名前</td></tr><tr><td>username</td><td>文字列</td><td>Salesforce org のユーザーのユーザー名</td></tr></tbody></table>

## update\_permissions

`update_permissions` イベントは、コンテンツ アイテムに対して明示的なパーミッション ルールが更新されたときにログに記録されます。

**注記:** 2024 年 10 月に非推奨になりました。代わりに [set\_permissions](#set-permissions) を使用してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>permissionType</td><td>文字列</td><td>パーミッションのタイプ: 明示的または未指定</td></tr></tbody></table>

## update\_permissions\_template

`update_permissions_template` イベントは、プロジェクトのパーミッション テンプレートが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>permissionType</td><td>文字列</td><td>パーミッションのタイプ。値が <code>explicit</code> の場合、[許可] または [拒否] のルールが設定されたことを意味します。<code>unspecified</code> の値は、ルールが削除されたか、[継承] に設定されたことを意味します。</td></tr><tr><td>templateType</td><td>文字列</td><td>ワークブックやデータ ソースなど、パーミッションを変更するために使用するパーミッション テンプレートのタイプ</td></tr></tbody></table>

## user\_create\_delete

`user_create_delete` イベントは、ユーザーが作成または削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>forUserName</td><td>文字列</td><td>アカウントの作成、更新、削除を行ったユーザーの名前</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>siteRole</td><td>文字列</td><td>ユーザーのサイト ロール。ユーザーがサイト上で持つことができる最大アクセス レベルを決定します</td></tr><tr><td>targetUserId</td><td>整数</td><td>アカウントの作成、更新、削除を行ったユーザー ID</td></tr><tr><td>targetUserLuid</td><td>文字列</td><td>アカウントの作成、更新、削除を行ったユーザー LUID</td></tr><tr><td>userOperation</td><td>文字列</td><td>作成、削除、サイト ロールの変更など、ユーザーに対して実行されるアクション</td></tr></tbody></table>

## vizql\_http\_request

`vizql_http_request` イベントはビュー操作イベントとも呼ばれ、ユーザーがパブリッシュされたコンテンツをどのように操作したかを記録します。このイベントは、ダッシュボードのパフォーマンスの監視、データ セキュリティの向上、およびユーザー エンゲージメントの分析に役立ちます。詳細については、「[アクティビティ ログを使用したデータ エクスポートの監視](https://help.tableau.com/current/online/ja-jp/activity_log_monitor_data_exports.htm)」と「[アクティビティ ログを使用したビューの読み込み時間の監視](https://help.tableau.com/current/online/ja-jp/activity_log_monitor_view_load_times.htm)」を参照してください。

**注:** このイベント タイプの部分的なデータのみを API で使用できます。完全なイベント ログを表示するには、\[アクティビティ ログ\] を設定して、ログ データを分析用に Amazon S3 バケットに送信します。詳細については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」を参照してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>duration</td><td>long</td><td>リクエストの処理にかかった時間 (ミリ秒)。</td></tr><tr><td>endpointName</td><td>文字列</td><td>着信側エンドポイントの名前</td></tr><tr><td>ipAddress</td><td>文字列</td><td>リクエストを開始したクライアント マシンまたは VPN の IP アドレス</td></tr><tr><td>method</td><td>文字列</td><td>GET、POST、PUT、DELETE など、使用されるリクエスト メソッド。</td></tr><tr><td>referrer</td><td>文字列</td><td>HTTP 参照元、またはリクエストのソース。</td></tr><tr><td>requestId</td><td>文字列</td><td>リクエスト ID</td></tr><tr><td>requestUri</td><td>文字列</td><td>HTTP リクエストのリクエスト URI</td></tr><tr><td>sessionId</td><td>文字列</td><td>セッション キーの新しい ID。作成の試行が失敗した場合は省略されます。</td></tr><tr><td>siteName</td><td>文字列</td><td>操作が行われたサイトの名前</td></tr><tr><td>siteUri</td><td>文字列</td><td>操作が行われたサイトの URI トークン</td></tr><tr><td>userAgent</td><td>文字列</td><td>アプリケーション、オペレーティング システム、バージョンなど、リクエストを開始したクライアント ソフトウェア。</td></tr><tr><td>viewLuid</td><td>文字列</td><td>ビューの LUID</td></tr><tr><td>viewName</td><td>文字列</td><td>ビューの名前</td></tr><tr><td>viewRepoUrl</td><td>文字列</td><td>ビューのリポジトリ URL</td></tr><tr><td>vizqlSessionId</td><td>文字列</td><td>VizQL セッション ID</td></tr><tr><td>workbookLuid</td><td>文字列</td><td>ワークブックの LUID</td></tr><tr><td>workbookName</td><td>文字列</td><td>ワークブックの名前</td></tr><tr><td>workbookRevision</td><td>整数</td><td>ワークブックのリビジョン番号。1.0 から始まり、新しいバージョンが公開されるたびに 0.1 ずつ増加します。</td></tr></tbody></table>