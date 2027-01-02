---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45a0863519fb34f19b38e7c1c97985c2a5ae980b1753387827178752798e1402
title: アクティビティ ログのテナント イベント タイプのリファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/ja-jp/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3a1660440d5942d8e31f665d073ca76ab2eb224c1cfd93d5d62deeac4d22f29
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログのテナント イベント タイプのリファレンス

このトピックでは、アクティビティ ログのテナント イベント タイプと属性について説明します。サイト イベントの詳細については、「[アクティビティ ログのサイト イベント タイプのリファレンス](https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm)」を参照してください。

## イベント タイプの詳細

次のコンテンツでは、アクティビティ ログのテナント イベント タイプと属性について説明します。右側にあるアルファベット順に並べられたイベント タイプのリストを使用するか、**Ctrl/cmd-F** を使用して、目的のキーワードに直接移動します。

**注:** イベントのタイムスタンプは ISO 8601 UTC 形式で記録されます。

## 共通の属性

次の表には、アクティビティ ログのすべてのテナント イベントに共通の属性が含まれています。イベント固有の属性については、このトピックの個々のイベント表を確認してください。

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
                            <td>eventId</td>
                            <td>文字列</td>
                            <td>イベントの一意の識別子</td>
                        </tr>
                        <tr>
                            <td>eventOutcome</td>
                            <td>文字列</td>
                            <td>操作の最終結果を表します。表示される値は次のとおりです。<ul><li><b>success:</b> 試行された操作が正常に完了しました。</li><li><b>unauthorized:</b> 操作を開始するユーザーに、実行権限が付与されていません。</li><li><b>client_error:</b> クライアント/呼び出し元に起因する理由によって、操作が失敗しました。例: 無効な API リクエスト パラメーター、クライアント接続のタイムアウト、スロットリング</li><li><b>internal_error:</b> 予期しない内部エラーによって、操作が失敗しました。</li></ul></td>
                        </tr>
                        <tr>
                            <td>eventOutcomeReason</td>
                            <td>文字列</td>
                            <td>イベントの結果に関する追加の詳細を提供します</td>
                        </tr>
                        <tr>
                            <td>eventProcessedTime</td>
                            <td>文字列</td>
                            <td>イベントがアクティビティ ログで参照できるようになったときのタイムスタンプ。イベントが発生したときのタイムスタンプを確認するには、<code>eventTime</code> 属性を使用してください。</td>
                        </tr>
                        <tr>
                            <td>eventTime</td>
                            <td>文字列</td>
                            <td>イベントが発生したときのタイムスタンプ</td>
                        </tr>
                        <tr>
                            <td>eventType</td>
                            <td>文字列</td>
                            <td>イベントのタイプ</td>
                        </tr>
                        <tr>
                            <td>eventVersion</td>
                            <td>文字列</td>
                            <td>イベントのスキーマ バージョン</td>
                        </tr>
                        <tr>
                            <td>initiatingSessionId</td>
                            <td>文字列</td>
                            <td>操作を開始したユーザー セッションの ID</td>
                        </tr>
                        <tr>
                            <td>initiatingUrl</td>
                            <td>文字列</td>
                            <td>呼び出された REST API エンドポイントの URL など、操作を開始した要求に関連付けられている URL。</td>
                        </tr>
                        <tr>
                            <td>initiatingUserAgent</td>
                            <td>文字列</td>
                            <td>操作を開始した要求に関連付けられている User-Agent HTTP ヘッダー</td>
                        </tr>
                        <tr>
                            <td>initiatingUserDisplayName</td>
                            <td>文字列</td>
                            <td>操作を開始したユーザーの表示名</td>
                        </tr>
                        <tr>
                            <td>initiatingUserEmail</td>
                            <td>文字列</td>
                            <td>操作を開始したユーザーのメール アドレス</td>
                        </tr>
                        <tr>
                            <td>initiatingUserId</td>
                            <td>文字列</td>
                            <td>操作を開始したユーザーのユーザー ID</td>
                        </tr>
                        <tr>
                            <td>initiatingUserIpAddress</td>
                            <td>文字列</td>
                            <td>操作を開始した要求のリモート クライアント IP アドレス。有効な IPv4 または IPv6 アドレスのいずれか。</td>
                        </tr>
                        <tr>
                            <td>initiatingUserRole</td>
                            <td>文字列</td>
                            <td>操作を開始するユーザーが実行できるロールまたは権限のレベル</td>
                        </tr>
                        <tr>
                            <td>podUri</td>
                            <td>文字列</td>
                            <td>操作が発生したポッドの統一資源識別子 (URI)</td>
                        </tr>
                        <tr>
                            <td>siteId</td>
                            <td>文字列</td>
                            <td>操作が発生したサイトの ID</td>
                        </tr>
                        <tr>
                            <td>siteName</td>
                            <td>文字列</td>
                            <td>操作が発生したサイトの名前</td>
                        </tr>
                        <tr>
                            <td>siteUri</td>
                            <td>文字列</td>
                            <td>操作が発生したサイトのユニフォーム リソース識別子 (URI)</td>
                        </tr>
                        <tr>
                            <td>tenantId</td>
                            <td>文字列</td>
                            <td>操作が発生したテナントの ID</td>
                        </tr>
                        <tr>
                            <td>tenantName</td>
                            <td>文字列</td>
                            <td>操作が発生したテナントの名前</td>
                        </tr>
                        <tr>
                            <td>tenantUri</td>
                            <td>文字列</td>
                            <td>操作が発生したテナントのユニフォーム リソース識別子 (URI)</td>
                        </tr>
                        <tr>
                            <td>traceUuid</td>
                            <td>文字列</td>
                            <td>バッチ内のすべてのイベント間で同一の自動生成された UUID (単一のユーザー アクションによって変更された複数の権限など)。</td>
                        </tr>
                    </tbody>
                </table>

## batch\_revoke\_personal\_access\_token

`batch_revoke_personal_access_token` イベントは、テナントが一時停止または削除されたとき、あるいはユーザーが削除されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>patUserId</td><td>文字列</td><td>PAT が取り消されたユーザーの ID。テナント全体で PAT が取り消されている場合は含まれません。</td></tr></tbody></table>

## batch\_revoke\_session

`batch_revoke_sessions` イベントは、テナントまたはユーザーに関連付けられているすべてのセッションが取り消されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>sessionUserId</td><td>文字列</td><td>セッションが取り消されたユーザーの ID。テナント全体でセッションが取り消されている場合は含まれません。</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

`create_or_update_oidc_config` イベントは、OIDC 構成が変更されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>isSecretUpdated</td><td>ブール</td><td>シークレットが更新されたかどうかを示します。実際のシークレット値は記録されません。この属性を使えば、管理者は、システム機能に影響を与える変更や、スケジュールされたシークレットのローテーションを適切に実行するための変更など、組織内で行われた変更を簡単に追跡できます。</td></tr><tr><td>newSettingsValue</td><td>文字列</td><td>新しい OIDC 構成キー</td></tr><tr><td>oldSettingsValue</td><td>文字列</td><td>以前の OIDC 構成設定</td></tr><tr><td>resourceId</td><td>文字列</td><td>OIDC 構成のリソース ID</td></tr></tbody></table>

## create\_or\_update\_saml\_config

`create_or_update_saml_config` イベントは、SAML 構成が変更されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newSettingsValue</td><td>文字列</td><td>新しい SAML 構成キー</td></tr><tr><td>oldSettingsValue</td><td>文字列</td><td>以前の SAML 構成設定</td></tr><tr><td>resourceId</td><td>文字列</td><td>SAML 構成のリソース ID</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

`create_or_update_uat_configuration` イベントは、統合アクセス トークン (UAT) JSON Web トークン (JWT) の構成が変更されたときに発生します。このイベントは、セキュリティのコンプライアンスとトラブルシューティングの変更を追跡するために使用されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>configId</td><td>文字列</td><td>UAT JWT 構成の一意の識別子 (UUID)</td></tr><tr><td>isSecretUpdated</td><td>ブール</td><td>シークレットが更新されたかどうかを示します。実際のシークレット値は記録されません。この属性は、管理者がパブリック キーまたは jwks_uri の値の変更を追跡するのに役立ちます。</td></tr><tr><td>issuer</td><td>文字列</td><td>JWT 発行者のクレーム値です。構成変更の影響を受ける IdP を特定するために使用されます。</td></tr><tr><td>newSettingsValue</td><td>文字列</td><td>新しい UATJWT 構成設定。値は JSON シリアル化され、publicKey や publicKeyActive などの機密性の高いキーは除外されます。</td></tr><tr><td>oldSettingsValue</td><td>文字列</td><td>以前の UATJWT 構成設定。値は JSON シリアル化され、publicKey や publicKeyActive などの機密性の高いキーは除外されます。</td></tr></tbody></table>

## create\_personal\_access\_token

`create_personal_access_token` イベントは、個人用アクセス トークン (PAT) が生成されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>expiresAt</td><td>文字列</td><td>PAT の有効期限が切れたときのタイムスタンプ。作成の試行が失敗した場合は含まれません。</td></tr><tr><td>tokenId</td><td>文字列</td><td>作成された PAT の ID。作成の試行が失敗した場合は含まれません。</td></tr><tr><td>tokenName</td><td>文字列</td><td>PAT の名前</td></tr></tbody></table>

## create\_private\_connection

`create_private_connection` イベントは、プライベート接続が作成されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>説明</td><td>文字列</td><td>プライベート接続の説明</td></tr><tr><td>endpointServiceName</td><td>文字列</td><td>プライベート接続の AWS エンドポイント サービス名</td></tr><tr><td>name</td><td>文字列</td><td>プライベート接続の名前</td></tr><tr><td>privateConnectionId</td><td>文字列</td><td>作成されたプライベート接続の ID</td></tr><tr><td>region</td><td>文字列</td><td>プライベート接続が作成された AWS リージョン</td></tr></tbody></table>

## create\_site

`create_site` イベントは、テナント内にサイトが作成されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## create\_tenant

`create_tenant` イベントは、テナントが作成されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## create\_user

`create_user` イベントは、テナント内に新しいユーザーが作成されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>テナントに追加されたユーザーのメール</td></tr><tr><td>language</td><td>文字列</td><td>テナントに追加されたユーザーの言語コード</td></tr><tr><td>locale</td><td>文字列</td><td>テナントに追加されたユーザーのロケール コード</td></tr><tr><td>userId</td><td>文字列</td><td>テナントに追加されたユーザーの一意の識別子</td></tr><tr><td>userName</td><td>文字列</td><td>テナントに追加されたユーザーのユーザー名</td></tr></tbody></table>

## create\_uat\_revocation

`create_uat_revocation` イベントは、JSON Web トークン (JWT) がブロック リストに追加されたときに発生します。このイベントは、セキュリティのコンプライアンスとアクセス制御の変更を追跡するために使用されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>revokedJwtRecords</td><td>文字列</td><td>ブロック リストに追加された JWT レコードの JSON 配列。各レコードには、「jti」(JWT ID) と「exp」(Unix エポック秒単位の有効期限タイムスタンプ) が含まれます。</td></tr></tbody></table>

## delete\_oidc\_config

`delete_oidc_config` イベントは、OIDC 構成が削除されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>idpConfigurationId</td><td>文字列</td><td>IdP 構成の ID</td></tr><tr><td>idpConfigurationName</td><td>文字列</td><td>IdP 構成の名前</td></tr><tr><td>resourceId</td><td>文字列</td><td>OIDC 構成のリソース ID</td></tr></tbody></table>

## delete\_private\_connection

`delete_private_connection` イベントは、テナント内でプライベート接続が削除されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>privateConnectionId</td><td>文字列</td><td>削除されたプライベート接続の ID</td></tr></tbody></table>

## delete\_saml\_config

`delete_saml_config` イベントは、SAML 構成が削除されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>idpConfigurationId</td><td>文字列</td><td>IdP 構成の ID</td></tr><tr><td>idpConfigurationName</td><td>文字列</td><td>IdP 構成の名前</td></tr><tr><td>resourceId</td><td>文字列</td><td>SAML 構成のリソース ID</td></tr></tbody></table>

## delete\_site

`delete_site` イベントは、テナントからサイトが削除されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## delete\_tenant

`delete_tenant` イベントは、テナントが削除されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## delete\_user

`delete_user` イベントは、テナントからユーザーが削除されたたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>削除されたユーザーのメール</td></tr><tr><td>userId</td><td>文字列</td><td>削除されたユーザーの ID</td></tr><tr><td>userName</td><td>文字列</td><td>削除されたユーザーのユーザー名</td></tr></tbody></table>

## delete\_uat\_configuration

`delete_uat_configuration` イベントは、ID プロバイダー (IdP) の JSON Web トークン (JWT) 構成が削除されたときに発生します。このイベントは、セキュリティのコンプライアンスとアクセス監視の変更を追跡するために使用されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>configId</td><td>文字列</td><td>削除された UAT JWT 構成の一意の識別子 (UUID)</td></tr><tr><td>issuer</td><td>文字列</td><td>削除された構成の JWT 発行者クレーム値。影響を受けた IdP の識別に使用されます。</td></tr></tbody></table>

## delete\_uat\_revocation

`delete_uat_revocation` イベントは、JSON Web トークン (JWT) がブロック リストから削除されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>jti</td><td>文字列</td><td>ブロック リストから JWT ID が削除されました</td></tr></tbody></table>

## get\_sites

`get_sites` イベントは、あるテナントの管理下にあるサイトのリストが要求されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## get\_users

`get_user` イベントは、テナントまたはサイト内のユーザーのリストが要求されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## jwt\_login

`jwt_login` イベントは、JSON Web Token (JWT) を使用して Tableau Cloud Manager (TCM) にサインインしたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>jti</td><td>文字列</td><td>JWT ID のクレーム。TCM にサインインするときにトークンを追跡するために使用されます。</td></tr><tr><td>jwtType</td><td>文字列</td><td>ログイン要求に使用される JWT のタイプ</td></tr><tr><td>newSessionId</td><td>文字列</td><td>このログイン要求によって作成されたセッション ID。失敗したログイン試行については、この属性は含まれません。</td></tr></tbody></table>

## list\_personal\_access\_tokens

`list_personal_access_tokens` イベントは、Tableau Cloud Manager (TCM) のすべての有効な個人用アクセス トークン (PAT) が要求されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## merge\_tenant

`merge_tenant` イベントは、Tableau Cloud Manager テナントが別のテナントにマージされたときに発生します。この統合により、クラウド管理者はすべてのサイトを 1 つのテナントで管理し、統一されたガバナンスの恩恵を受けることができます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>sourceTenantId</td><td>文字列</td><td>マージ操作におけるソース テナントの ID</td></tr><tr><td>sourceTenantName</td><td>文字列</td><td>マージ操作におけるソース テナントの名前</td></tr><tr><td>sourceTenantUri</td><td>文字列</td><td>マージ操作におけるソース テナントの統一資源識別子 (URI)</td></tr></tbody></table>

## migrate\_site

`migrate_site` イベントは、サイトがテナントに移行したときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## personal\_access\_token\_login

`personal_access_token_login` イベントは、個人アクセス トークン (PAT) を使用して Tableau Cloud Manager にサインインしたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newSessionId</td><td>文字列</td><td>このログイン要求によって作成されたセッション ID。ログインに失敗した場合は含まれません。</td></tr><tr><td>tokenId</td><td>文字列</td><td>ログインに使用した PAT の ID</td></tr><tr><td>tokenName</td><td>文字列</td><td>PAT の名前</td></tr></tbody></table>

## reactivate\_site

`reactivate_site` イベントは、テナント内のサイトが再度有効化されたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## revoke\_personal\_access\_token

`revoke_personal_access_token` イベントは、Tableau Cloud Manager で個人アクセス トークン (PAT) が取り消されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>tokenId</td><td>文字列</td><td>PAT の ID が取り消されました</td></tr><tr><td>tokenName</td><td>文字列</td><td>PAT の名前</td></tr></tbody></table>

## revoke\_session

`revoke_session` イベントは、ユーザーによる明示的なログアウトや、セッションの期限切れなど、セッションの取り消しによってユーザーがログアウトしたときに発生します。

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
                                <td colspan="3">このイベントでは共通の属性のみが使用されます。詳細については、このトピックの「<a href="#common-attributes">共通の属性</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>

## site\_capacity\_change

`site_capacity_change` イベントは、特定のサイトの容量割り当てが変更されたときに発生します。各イベントは 1 つの容量タイプにのみ適用されます。複数の容量を変更すると、それぞれに個別のイベントが生成されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>capacityName</td><td>文字列</td><td>変更された容量タイプの正式名</td></tr><tr><td>newCapacityAmount</td><td>整数</td><td>サイトに割り当てられた新しい容量数</td></tr><tr><td>oldCapacityAmount</td><td>整数</td><td>サイトに割り当てられていた以前の容量</td></tr></tbody></table>

## site\_capacity\_default\_change

`site_capacity_default_change` イベントは、既定のサイト容量の割り当てがテナント レベルで変更されたときに発生します。この既定値はテナントに追加された新しいサイトに適用され、既存のサイトは変更されません。変更によって特定のサイトを変更するのではなく、テナントの既定値が設定されるため、`siteId`、`siteName`、および `siteUri` 属性は null です。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>capacityName</td><td>文字列</td><td>変更された容量タイプの正規名です。</td></tr><tr><td>newCapacityAmount</td><td>整数</td><td>新しい既定の容量数</td></tr><tr><td>oldCapacityAmount</td><td>整数</td><td>以前の既定の容量数</td></tr></tbody></table>

## site\_limits\_change

`site_limits_change` イベントは、サイト ロール (Creator、Explorer、または Viewer) のサイト レベルのライセンス容量制限が変更されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newCreatorCapacity</td><td>整数</td><td>Creator のサイト ロール制限の新しい値。新しい制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Creator の新しい制限は、既定のクラウド制限に設定されています</td></tr><tr><td>newExplorerCapacity</td><td>整数</td><td>Explorer のサイト ロール制限の新しい値。新しい制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Explore の新しい制限は、既定のクラウド制限に設定されています</td></tr><tr><td>newViewerCapacity</td><td>整数</td><td>Viewer のサイト ロール制限の新しい値新しい制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Viewer の新しい制限は、既定のクラウド制限に設定されています</td></tr><tr><td>oldCreatorCapacity</td><td>整数</td><td>Creator のサイト ロール制限の以前の値。以前の制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Creator の以前の制限は、既定のクラウド制限に設定されていました</td></tr><tr><td>oldExplorerCapacity</td><td>整数</td><td>Explorer のサイト ロール制限の以前の値。以前の制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Explorer の以前の制限は、既定のクラウド制限に設定されていました</td></tr><tr><td>oldViewerCapacity</td><td>整数</td><td>Viewer の サイト ロール制限の以前の値。以前の制限が既定のクラウド制限である場合は含まれません。</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>ブール</td><td>Viewer の以前の制限は、既定のクラウド制限に設定されていました</td></tr></tbody></table>

## suspend\_site

`suspend_site` イベントは、テナント内のサイトが一時停止されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>suspensionSource</td><td>文字列</td><td>サイトの一時停止に関するソース</td></tr></tbody></table>

## tcm\_activity\_log\_access

`tcm_activity_log_access` イベントは、Tableau Cloud Manager (TCM) アクティビティ ログ データにアクセスしたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>eventProcessedTimeEnd</td><td>文字列</td><td>アクセスしたデータの終了時刻 (イベント処理のタイムスタンプに基づく)。含まれていない場合は、利用可能なすべてのデータにアクセスしたものと想定します。</td></tr><tr><td>eventProcessedTimeStart</td><td>文字列</td><td>アクセスしたデータの開始時刻 (イベント処理のタイムスタンプに基づく)。含まれていない場合は、利用可能なすべてのデータにアクセスしたものと想定します。</td></tr><tr><td>eventTypeAccessed</td><td>文字列</td><td>アクセスしたイベントのタイプ。含まれていない場合は、利用可能なすべてのデータにアクセスしたものと想定します。</td></tr></tbody></table>

## track\_private\_connection\_usage

`track_private_connection_usage` イベントは、テナント内のプライベート接続の使用状況を監視し、1 時間ごとにデータをログに記録します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>エンドポイント</td><td>文字列</td><td>プライベート接続の Virtual Private Cloud (VPC) エンドポイント ID</td></tr><tr><td>endpointServiceName</td><td>文字列</td><td>プライベート接続の AWS エンドポイント サービス名</td></tr><tr><td>endpointServiceRegion</td><td>文字列</td><td>プライベート接続の AWS エンドポイント サービス地域</td></tr><tr><td>usageQuantity</td><td>long</td><td>プライベート接続を介して転送されるデータの量 (バイト単位)。この値は、ログ エントリの 1 時間前の使用状況を反映しています。</td></tr></tbody></table>

## update\_personal\_access\_token

`update_personal_access_token` イベントは、個人用アクセス トークン (PAT) が更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>expiresAt</td><td>文字列</td><td>PAT の有効期限が切れたときのタイムスタンプ</td></tr><tr><td>tokenId</td><td>文字列</td><td>作成された PAT の ID。作成の試行が失敗した場合は含まれません。</td></tr><tr><td>tokenName</td><td>文字列</td><td>PAT の名前</td></tr></tbody></table>

## update\_private\_connection

`update_private_connection` イベントは、プライベート接続が更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newDescription</td><td>文字列</td><td>プライベート接続の新しい説明</td></tr><tr><td>newSiteIds</td><td>文字列</td><td>新しいプライベート接続のサイト ID のコンマ区切りリスト。</td></tr><tr><td>oldDescription</td><td>文字列</td><td>プライベート接続の以前の説明</td></tr><tr><td>oldSiteIds</td><td>文字列</td><td>以前のプライベート接続のサイト ID のコンマ区切りリスト。</td></tr><tr><td>privateConnectionId</td><td>文字列</td><td>更新されたプライベート接続の ID</td></tr></tbody></table>

## update\_session

`update_session` イベントは、セッションの有効期限が更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>expiresAt</td><td>文字列</td><td>セッションの新しい有効期限</td></tr></tbody></table>

## update\_tenant

`update_tenant` イベントは、テナント名またはステータスが更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newStatus</td><td>文字列</td><td>更新後のテナント ステータス</td></tr><tr><td>newTenantName</td><td>文字列</td><td>更新後のテナント名</td></tr><tr><td>newTenantOrg62Id</td><td>文字列</td><td>更新後のテナント Org62 ID</td></tr><tr><td>newTenantUri</td><td>文字列</td><td>更新後のテナントの統一資源識別子 (URI)</td></tr><tr><td>oldStatus</td><td>文字列</td><td>更新前のテナント ステータス</td></tr><tr><td>oldTenantOrg62Id</td><td>文字列</td><td>更新前のテナント Org62 ID</td></tr></tbody></table>

## update\_user

`update_user` イベントは、テナント内の既存のユーザーが更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>newEmail</td><td>文字列</td><td>ユーザーの新しいメール</td></tr><tr><td>newLanguage</td><td>文字列</td><td>ユーザーの新しい言語コード</td></tr><tr><td>newLocale</td><td>文字列</td><td>ユーザーの新しいロケール コード</td></tr><tr><td>oldEmail</td><td>文字列</td><td>ユーザーの以前のメール</td></tr><tr><td>oldLanguage</td><td>文字列</td><td>ユーザーの以前の言語コード</td></tr><tr><td>oldLocale</td><td>文字列</td><td>ユーザーの以前のロケール コード</td></tr><tr><td>userId</td><td>文字列</td><td>追加されたユーザーの一意の ID</td></tr><tr><td>userName</td><td>文字列</td><td>テナントに追加されたユーザーのユーザー名</td></tr></tbody></table>

## update\_user\_site\_role

`update_user_site_role` イベントは、サイト ロールの追加、変更、または削除によって、サイトへのユーザーのアクセスが更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>テナントに追加されたユーザーのメール</td></tr><tr><td>newIdp</td><td>文字列</td><td>サイト ユーザーに割り当てられた新しい認証方法。ユーザーがサイトから削除されている場合は NULL になります。</td></tr><tr><td>newRole</td><td>文字列</td><td>ユーザーの新しいサイト ロール。ユーザーがサイトから削除されている場合は NULL になります。</td></tr><tr><td>oldIdp</td><td>文字列</td><td>サイト ユーザーに割り当てられた以前の認証方法。ユーザーが以前にサイト ロールを持っていなかった場合は NULL になります。</td></tr><tr><td>oldRole</td><td>文字列</td><td>ユーザーの以前のサイト ロール。ユーザーが以前にサイト ロールを持っていなかった場合は NULL になります。</td></tr><tr><td>userId</td><td>文字列</td><td>ユーザーの一意の識別子</td></tr><tr><td>userName</td><td>文字列</td><td>サイトに追加されたユーザーのユーザー名</td></tr></tbody></table>

## update\_user\_tenant\_role

`update_user_tenant_role` イベントは、クラウド管理者ロールの追加、変更、または削除によって、テナントへのユーザーのアクセスが更新されたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>email</td><td>文字列</td><td>テナントに追加されたユーザーのメール</td></tr><tr><td>newIdp</td><td>文字列</td><td>テナント ユーザーに割り当てられた新しい認証方法。ユーザーがテナントから削除されている場合は NULL になります。</td></tr><tr><td>newRole</td><td>文字列</td><td>ユーザーの新しいテナント ロール。ユーザーがテナントから削除されている場合は NULL になります。</td></tr><tr><td>oldIdp</td><td>文字列</td><td>テナント ユーザーに割り当てられた以前の認証方法。ユーザーが以前にテナント ロールを持っていなかった場合は NULL になります。</td></tr><tr><td>oldRole</td><td>文字列</td><td>ユーザーの以前のテナント ロール。ユーザーが以前にテナント ロールを持っていなかった場合は NULL になります。</td></tr><tr><td>userId</td><td>文字列</td><td>ユーザーの一意の識別子</td></tr><tr><td>userName</td><td>文字列</td><td>テナントに追加されたユーザーのユーザー名</td></tr></tbody></table>

## user\_login\_create\_session

`user_login_create_session` イベントは、ユーザーがサインイン ページまたはその他のインタラクティブ ログインを通じて Tableau Cloud Manager (TCM) にサインインしたときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>expiresAt</td><td>文字列</td><td>セッションの有効期限が切れたときのタイムスタンプ。作成の試行が失敗した場合は含まれません。</td></tr><tr><td>idpId</td><td>文字列</td><td>ユーザーの認証方法を示す IdP の ID。</td></tr><tr><td>idpName</td><td>文字列</td><td>ユーザーの認証方法を示す IdP の名前。</td></tr><tr><td>newSessionId</td><td>文字列</td><td>セッション キーの新しい ID。作成の試行が失敗した場合は含まれません。</td></tr></tbody></table>

## validate\_uat\_jwt

`validate_uat_jwt` イベントは、JSON Web トークン (JWT) を検証したときに発生します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>configId</td><td>文字列</td><td>検証に使用される JWT 構成 ID</td></tr><tr><td>jti</td><td>文字列</td><td>JWT ID のクレーム。サインイン時のトークンを追跡するために使用されます。</td></tr><tr><td>jwtIssuer</td><td>文字列</td><td>JWT 発行者 (iss) のクレーム</td></tr><tr><td>resourceId</td><td>文字列</td><td>検証エンドポイントに渡されるリソースの ID。tenantId または siteId のいずれか。</td></tr><tr><td>scope</td><td>文字列</td><td>承認に使用される JWT スコープのクレーム</td></tr><tr><td>tokenExpirationTime</td><td>文字列</td><td>JWT 有効期限 (exp) のクレーム値</td></tr><tr><td>username</td><td>文字列</td><td>JWT に含まれるユーザー名</td></tr></tbody></table>