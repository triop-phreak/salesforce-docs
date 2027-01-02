---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87c6a84f1d58e52fdeed7f64d7d22d91562c227c816e75c39b7d13257b865275
title: 이메일 알림에 사용자 지정 SMTP 서버 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/ko-kr/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d47f4ea00e42b87011930f80a4b8a970d347160cdf1f3ddeb8184dea6612377d
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 이메일 알림에 사용자 지정 SMTP 서버 사용

사용자가 통합 문서 및 뷰를 구독하거나 데이터 기반 알림을 수신할 때 Tableau Cloud에서 이메일 알림을 보냅니다. 기본적으로 이러한 이메일은 기본 Tableau 이메일 서버(`@cloudmail.tableau.com`)에서 전송됩니다.

자체 SMTP(Simple Mail Transfer Protocol) 서버를 통해 이메일을 라우팅하도록 이 설정을 업데이트할 수 있습니다. 사용자 지정 서버를 사용하면 도메인에서 알림이 전송되고 구독 첨부 파일은 기본값인 2MB에서 최대 10MB까지 가능합니다. Tableau Cloud는 기본 인증뿐 아니라 Microsoft SMTP용 OAuth 2.0을 지원합니다.

## 필수 요건

사용자 지정 메일 서버를 사용하기 전에 사이트에 대한 사이트 관리자 액세스 권한이 있는지 확인하십시오. 조직의 이메일 게이트웨이 및 스팸 필터가 사이트 설정에서 구성한 특정 도메인의 이메일 및 보낸 사람 값을 허용해야 합니다.

네트워크는 다음과 같은 전용 Tableau Cloud IP 주소의 인바운드 트래픽도 허용해야 합니다.

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

인증 방법에 따라 필요한 다음 정보를 수집합니다.

### 기본 인증을 위한 요구 사항

- **SMTP 서버 주소.** 예를 들어 `mail.example.com`입니다.
- **포트 번호.** 안전한 전송을 위해 포트 `587`을 사용합니다.
- **사용자 이름 및 비밀번호.** 이는 보내는 사서함 계정의 ID입니다.

### Microsoft SMTP용 OAuth 2.0을 위한 요구 사항

- **SMTP 서버 주소.** 이는 일반적으로 `smtp.office365.com`입니다.
- **포트 번호.** 안전한 전송을 위해 포트 `587`을 사용합니다.
- **Microsoft Entra 앱 자격 증명 및 API 사용 권한.** `Tenant ID`, `Client ID` 및 `Client Secret`이 필요합니다. Microsoft 관리자가 Microsoft Entra 관리 센터에서 응용 프로그램을 등록하고 SMTP 액세스에 필요한 특정 메일 사용 권한을 할당해야 합니다. 아직 이러한 설정을 구성하지 않은 경우 정확한 사용 권한 할당 단계는 Microsoft Learn에서 [OAuth를 사용하여 IMAP, POP 또는 SMTP 응용 프로그램 인증(영문)](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application)을 참조하십시오.

**참고:** 이러한 요구 사항은 타사 응용 프로그램에 의존하기 때문에 당사가 모르는 사이에 변경될 수 있습니다. 필드명이나 레이블이 Microsoft Entra 관리 센터와 일치하지 않는 경우 Microsoft 설명서를 참조하십시오.

## Tableau Cloud에서 사용자 지정 SMTP 설정 구성

사이트에 사용자 지정 SMTP 서버를 사용하려면:

1. Tableau Cloud 사이트에 사이트 관리자로 로그인합니다.
2. 탐색 패널에서 설정을 선택합니다.
3. 일반 탭에서 이메일 알림 사용자 지정 섹션으로 스크롤합니다.
4. 사용자의 SMTP 서버 사용(사용자가 설정한 도메인으로 이동하는 링크) 옵션을 선택합니다.
5. SMTP 서버 주소 필드에 메일 서버 주소를 입력합니다.
6. 포트 번호 필드에 네트워크 포트를 입력합니다.
7. SMTP 인증 방법으로 다음 옵션 중 하나를 선택합니다.
    
    - **기본 인증:** 메일 계정의 사용자 이름 및 비밀번호를 입력합니다.
    - **Microsoft SMTP용 OAuth 2.0:** Microsoft Entra 관리 센터에 표시되는 것과 정확히 동일한 Microsoft 테넌트, 클라이언트 ID, 및 클라이언트 암호 값을 입력합니다.
8. Tableau Cloud에서 탐색 하이퍼링크에 사용하려는 도메인 이름을 링크에 사용된 도메인 필드에 입력합니다.
9. 알림의 보내는 사람 라인을 사용자 지정하려면 이메일 보낸 사람 이름 및 이메일 로컬 이름 또는 이메일 주소를 입력합니다.
10. Tableau Cloud으로 되돌아오는 링크를 포함하려면 알림 이메일에 링크 포함 확인란을 선택합니다. 구독 취소 링크는 항상 포함됩니다.
11. 저장을 선택합니다.

## SMTP 필드 참조

다음 표를 사용하여 메일 설정을 Tableau Cloud의 필드에 매핑하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>필드명</th><th>설명</th></tr><tr><td>SMTP 서버 주소</td><td>아웃바운드 메일 서버의 주소입니다. 예를 들어 <code>smtp.office365.com</code>입니다.</td></tr><tr><td>포트 번호</td><td>서버가 보안 메일을 위해 사용하는 네트워크 포트입니다.</td></tr><tr><td>SMTP 인증 방법</td><td>사서함의 보안 유형입니다. <span class="uicontrol">기본 인증</span> 또는 <span class="uicontrol">Microsoft SMTP용 OAuth 2.0</span> 중 하나입니다.</td></tr><tr><td>테넌트</td><td>Microsoft 앱 등록을 위한 테넌트 ID입니다. 이 필드는 OAuth 2.0에서만 나타납니다.</td></tr><tr><td>클라이언트 ID</td><td>Microsoft 앱 등록용 응용 프로그램 ID입니다. 이 필드는 OAuth 2.0에서만 나타납니다.</td></tr><tr><td>클라이언트 암호</td><td>Microsoft 앱 등록을 위해 생성된 암호 값(응용 프로그램 비밀번호라고도 함)입니다. 이 필드는 OAuth 2.0에서만 나타납니다.</td></tr><tr><td>링크에 사용되는 도메인</td><td><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>이 이메일 내의 탐색 링크에 추가하는 도메인 이름입니다.</td></tr><tr><td>이메일 보낸 사람 이름</td><td>받은 편지함의 보내는 사람 라인에 표시되는 이름입니다. 예를 들어 <code>Internal Analytics Alerts</code>입니다.</td></tr><tr><td>이메일 로컬 이름 또는 이메일 주소</td><td><code>no-reply@yourdomain.com</code>과 같이 메시지를 보내는 이메일 주소입니다.</td></tr><tr><td>알림 이메일에 링크 포함</td><td>뷰로 다시 돌아가는 링크를 이메일 텍스트 내부에 추가하는 옵션입니다. 구독 취소 링크는 항상 포함됩니다.</td></tr></tbody></table>

## 기본 Tableau 이메일 서버로 되돌리기

사용자 지정 SMTP 구성 사용을 중지하려면 사이트 설정에서 기본 Tableau 이메일 서버 옵션을 선택하면 됩니다.

차단된 사용자 계정 및 전송 실패를 방지하려면 조직의 보안 정책이 다음 주소의 트래픽을 허용하는지 확인하십시오.

- **기본 도메인:** `@cloudmail.tableau.com`
- **기본 IP 주소:** `54.240.86.205`, `54.240.86.204`, `54.240.119.142` 및 `54.240.119.141`

## 사용자 지정 SMTP 연결 문제 해결

### 누락되거나 일부만 있는 이메일 첨부 파일

사용자 지정 SMTP 서버가 지원하는 구독 첨부 파일 최대 용량은 10MB입니다. 통합 문서가 이 크기를 초과하면 Tableau Cloud이 첨부 파일의 일부만 보내려고 합니다. 첨부 파일이 너무 커서 전달할 수 없는 경우 구독자에게 오류 알림이 전송됩니다.

### 이메일 전송 중지

사용자 지정 SMTP 계정 비밀번호가 변경되거나 Microsoft 클라이언트 암호가 만료된 경우 인증 핸드셰이크가 실패하고 Tableau Cloud이 알림 전송을 중지합니다. 서비스 중단을 방지하려면 자격 증명 수명 주기를 정기적으로 검토하십시오.