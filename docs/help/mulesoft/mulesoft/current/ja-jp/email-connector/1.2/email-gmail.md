---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0975b145b19a23199290c3dd71332790c81e3790df4e85d2aa1c24fee9dc2daa
title: Gmail への接続
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/email-connector/1.2/email-gmail.md
canonical_url: https://docs.mulesoft.com/jp/email-connector/1.2/email-gmail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3b1538eecc5302d9e8822f77f7c41e01759e96127cc19227523ce176e098781
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.2"
latest: false
---
# Gmail への接続

Gmail アカウントに接続するように Email Connector を設定します。

## [](#gmail-アカウントでのアプリパスワードの設定)Gmail アカウントでのアプリパスワードの設定

Email Connector を介してメールを Gmail アカウントに送信するには、Gmail アカウントで [アプリパスワードを設定](https://support.google.com/accounts/answer/185833?visit_id=637917932546436561-2352829986&p=InvalidSecondFactor&rd=1)​します。

通常の Gmail メールパスワードの代わりにアプリパスワードを使用します。これにより、MFA (多要素認証) で保護されたメールを使用できます。

## [](#imap-設定)IMAP 設定

次の必須パラメーターを設定します。

- Gmail IMAP 接続: `IMAPS Connetion`
- Gmail IMAP サーバーアドレス: `imap.gmail.com`
- Gmail ユーザー名: 完全な Gmail アドレス (例: ​\`user@gmail.com\`​)。
- Gmail パスワード: Gmail パスワード。
- Gmail IMAP ポート (SSL): `993`
- TLS 接続: `Check insecure`

```xml
<email:imap-config name="gmail">
  <email:imaps-connection host="imap.gmail.com"
    port="993" user="user@gmail.com"
    password="mypassword">
    <tls:context>
        <tls:trust-store insecure="true"/>
    </tls:context>
  </email:imaps-connection>
</email:imap-config>
```

## [](#pop3-設定)POP3 設定

次の必須パラメーターを設定します。

- Gmail POP3 接続: `POP3S Connetion`
- Gmail POP サーバーアドレス: `pop.gmail.com`
- Gmail ユーザー名: 完全な Gmail アドレス (例: ​\`user@gmail.com\`​)。
- Gmail パスワード: Gmail パスワード。
- Gmail POP ポート (SSL): `995`
- TLS 接続: `Check insecure`

```xml
<email:pop3-config name="gmail">
    <email:pop3s-connection host="pop.gmail.com"
      port="995"  user="user@gmail.com"
      password="mypassword">
        <tls:context>
            <tls:trust-store insecure="true"/>
        </tls:context>
    </email:pop3s-connection>
</email:pop3-config>
```

## [](#smtp-設定)SMTP 設定

次の必須パラメーターを設定します。

- Gmail SMTP 接続: `SMTPS Connetion`
- Gmail SMTP サーバーアドレス: `smtp.gmail.com`
- Gmail ユーザー名: 完全な Gmail アドレス (例: ​\`user@gmail.com\`​)。
- Gmail パスワード: Gmail パスワード。
- Gmail SMTP ポート (SSL): `465`
- TLS 接続: `Check insecure`

```xml
<email:smtp-config name="smtp-gmail" from="sender@gmail.com">
    <email:smtps-connection host="smtp.gmail.com"
      port="465" password="mypassword"
      user="user@gmail.com">
        <tls:context enabledProtocols="TLSv1.2,SSLv3">
            <tls:trust-store insecure="true"/>
        </tls:context>
    </email:smtps-connection>
</email:smtp-config>
```

## [](#smtps-接続の問題のトラブルシューティング)SMTPS 接続の問題のトラブルシューティング

SMTPS 接続の問題のトラブルシューティング方法は、Gmail アカウントで 2 要素認証が設定されているかどうかによって異なります。

2 要素認証が設定されている場合の手順は、次のとおりです。

1. **安全性の低いアプリ**​を有効にする必要はありません。
2. アプリ固有のパスワードを生成し、通常のパスワードの代わりにそれを使用します。  
    詳細は、 [「アプリパスワードでログインする」](https://support.google.com/accounts/answer/185833)​を参照してください。

2 要素認証が設定されていない場合の手順は、次のとおりです。

1. **安全性の低いアプリ**​を有効にします。
2. 通常のパスワードの使用が機能しない場合は、 [「Google アカウントへのアクセスを許可」](https://accounts.google.com/DisplayUnlockCaptcha)​に移動して次の手順を実行します。
    
    1. ユーザー名とパスワードを入力します。
    2. Captcha 画面の文字を入力します。
    3. Mule アプリケーションに戻り、もう一度フローを実行します。