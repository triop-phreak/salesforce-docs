---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13bda9563fa798ad133bf96725fa47dba494fd9a71c604b0db9f457961b44e1b
title: SAML 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml_trouble.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1a84cdd059b86c73cb5cd8f5818beb3135fe83cd62e7451b6c0ff463ea62788
description: Troubleshoot SAML authentication issues in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAML 문제 해결

이 항목에서는 SAML 인증을 구성할 때 발생할 수 있는 문제를 해결하기 위한 정보를 제공합니다.

## 필수 어설션 및 메타데이터가 올바르게 매핑되지 않음

대부분의 문제가 IdP에서 가져온 메타데이터나 직접 입력한 어설션 이름이 해당하는 IdP 특성과 일치하지 않기 때문에 발생합니다.SAML 문제를 해결하려면 먼저 인증 페이지의 1~5 단계(Tableau Cloud) 또는 1~4 단계(TCM)에 표시되는 정보가 IdP의 SAML 구성 설정과 일치하는지 확인합니다.

Tableau Cloud또는 TCM에서는 사용자 이름을 포함하는 IdP 어설션이 필요합니다.2~5단계(Tableau Cloud) 또는 2~4단계(TCM)를 확인하는 것 외에 Tableau Cloud와 IdP 간에서 사용자의 사용자 이름이 일치하는지 확인합니다.

## ID 공급자가 로그인 페이지를 표시하지 않음

사용자가 Tableau Cloud 또는 TCM 로그인 페이지에서 사용자 이름을 제공하면 Tableau에서 요청이 ID 공급자(IdP)로 리디렉션되지만 IdP가 SAML 로그인 페이지를 반환하지 않습니다.IdP가 다음과 같은 이유로 인해 로그인 페이지를 반환할 수 없습니다.

- SSO 서비스 URL이 잘못되었습니다.
    
    IdP 메타데이터를 가져올 때 SSO 서비스 URL 필드에 올바른 URL이 표시되는지 확인합니다.
- IdP가 받은 인증 요청을 인식하지 못합니다.
    
    예를 들어 Tableau Cloud 또는 TCM 엔터티 ID가 잘못되었을 수도 있습니다.인증 페이지의 SAML 구성 설정이 손상되었거나 실수로 변경된 경우 이 문제가 발생할 수 있습니다.

이 문제를 해결하려면 SAML 구성의 1~2단계를 반복합니다.

1. IdP 계정에 로그인하고 IdP 메타데이터를 내보냅니다.
2. 다음 작업 중 하나를 수행합니다.
    
    - Tableau Cloud에 로그인하고 설정 > 인증 페이지로 이동한 다음 인증 구성 옆에 있는 동작 메뉴를 클릭하고 편집을 선택합니다.구성 편집 페이지의 2단계에서 메타데이터를 다시 가져와서 업로드합니다.
    - TCM에 로그인하고 설정 > 인증 페이지로 이동하여 SAML 인증 유형 아래에서 구성(필수) 드롭다운 화살표를 클릭합니다.2단계에서 메타데이터를 다시 가져와서 업로드합니다.

## IdP 로그인 후 아무 일도 일어나지 않음

사용자가 IdP의 로그인 페이지에서 잘못된 자격 증명을 제공하거나 사용자에게 SAML을 사용할 권한이 없는 경우 일부 IdP는 인증이 실패한 후 Tableau로 컨트롤을 반환하지 않습니다.

Tableau Cloud의 사용자 페이지에서 사용자에게 SAML 인증에 대한 권한이 있는지 여부를 확인할 수 있습니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/saml_site_troubleshoot1.png)

## 전체 이름 필드에 사용자의 이메일 주소가 표시됨

SAML 사이트의 경우, 인증 페이지에서 SAML 설정의 3.특성 매핑 단계에서 성과 이름 또는 전체 이름에 대한 어설션이 제공되지 않은 경우 전체 이름 필드가 이메일 주소로 채워집니다.

## Single Sign-On을 사용하는 경우 사용자를 인증할 수 없음

SAML 인증은 Tableau 외부에서 수행됩니다. 따라서 인증 관련 문제 해결이 어려울 수 있습니다.하지만 로그인 시도가 Tableau Cloud에 기록됩니다.로그 파일의 스냅샷을 만들고 이 스냅샷을 사용하여 문제를 해결할 수 있습니다.

Tableau Cloud에서 인증 문제가 발생하는 경우 로그 파일을 검토하여 IdP가 반환한 사용자 이름 특성 값이 사용자의 사용자 이름과 일치하는지 확인합니다.

로그 파일을 다운로드하려면

1. Tableau Cloud 또는 TCM에 로그인합니다.
2. 설정 > 인증 페이지로 이동하여 다음 중 하나를 수행합니다.
    
    - Tableau Cloud에서 인증 구성 옆에 있는 동작 메뉴를 클릭하고 편집을 선택합니다.단계 7.구성 테스트 아래의 SAML 문제 해결에서 로그 다운로드 단추를 클릭합니다.
    - TCM에서 SAML 인증 유형 아래에서 구성(필수) 드롭다운 화살표를 클릭합니다.단계 6.구성 테스트 아래의 SAML 문제 해결에서 로그 다운로드 단추를 클릭합니다.

## 명령줄 유틸리티를 통한 로그인

Tableau Cloud가 SAML을 사용하도록 구성되어 있어도 [tabcmd](https://help.tableau.com/current/online/ko-kr/tabcmd.htm)를 사용하여 Tableau Cloud에 로그인할 때는 인증에 SAML이 사용되지 않습니다.이 도구를 사용하려면 개인용 액세스 토큰이 필요합니다..