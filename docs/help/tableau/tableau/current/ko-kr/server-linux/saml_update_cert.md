---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fff25001b3997c33cdaa77eeb9e569ee65a86057523a2102986b52bcbda6478
title: SAML 인증서 업데이트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a066215d68b3624d66e3b9c5214da7c4e5ca842f7d7daa0d45316f9a3a60e9d
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAML 인증서 업데이트

SAML 인증을 구성한 후 인증서를 주기적으로 업데이트해야 할 수 있습니다. 일부 경우 IT 환경의 운영 변경을 위해 인증서를 변경해야 할 수 있습니다. 어느 경우에나 TSM 또는 사이트 인증 페이지를 사용하여 이미 구성된 SAML 인증서를 업데이트해야 합니다.

아래에 서버 전체 및 사이트 관련 SAML 구현에 대한 인증서 및 키 파일을 업데이트하는 단계가 나와 있습니다.

## 서버 전체 SAML에 대한 인증서 업데이트

서버 전체 SAML에 대한 인증서(및 필요한 경우 해당하는 키 파일)를 변경하거나 업데이트하려면

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.
2. Tableau Server를 중지합니다.
    
    TSM 웹 UI에서 Tableau Server가 실행 중임을 클릭하고 Tableau Server 중지를 선택하거나 명령줄에서 `[tsm stop](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm)` 명령을 사용하여 이 작업을 수행할 수 있습니다.
3. 구성 탭에서 사용자 ID 및 액세스를 선택한 다음 인증 방법 탭을 선택합니다.
    
    ![Tableau 서비스 관리자 사용자 인증 설정](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-user-auth.png "이미지")
4. 인증 방법에서 SAML을 선택합니다.
5. GUI에서 1~4단계를 완료하여 SAML 인증서 파일을 업데이트하고 Tableau Server와 IdP 간에 메타데이터를 교환할 수 있습니다.
    
    ![SAML 구성 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/saml_config.png)
6. 구성 정보를 입력한 후 보류 중인 변경 내용 저장을 클릭합니다.
7. 페이지 맨 위에서 보류 중인 변경 내용을 클릭합니다.
    
    ![보류 중인 변경 내용이 있음을 나타내는 Tableau Server Manager 툴바입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-pending-changes-btn.png)
8. 변경 내용 적용 후 다시 시작을 클릭합니다.

인증서를 변경한 후 `tsm pending-changes apply`를 실행하여 Tableau Server 서비스를 다시 시작해야 합니다. 컴퓨터에서 SAML 인증서를 사용하는 다른 모든 서비스도 다시 시작하는 것이 좋습니다. 운영 체제의 루트 인증서를 변경하는 경우 컴퓨터를 다시 부팅해야 합니다.

## 사이트별 SAML용 인증서 업데이트

Tableau 사이트 메타데이터에 사용되는 인증서는 Tableau에서 제공하며 구성할 수 없습니다. 사이트 관련 SAML에 대한 인증서를 업데이트하려면 새 인증서를 IdP에 업로드하고 메타데이터를 Tableau Server와 다시 교환해야 합니다.

1. 사이트에 서버 또는 사이트 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 인증 유형에서 연결 편집을 선택하여 확장합니다.
3. 새 탭 또는 창을 열고 IdP 계정에 로그인합니다.
4. IdP의 설명서에 제공된 지침을 사용하여 새 SAML 인증서를 업로드합니다.
5. Tableau Server에 제공할 새 XML 메타데이터 파일을 다운로드합니다.
6. Tableau Server의 인증 페이지로 돌아가 UI의 4단계에서 IdP에서 다운로드한 메타데이터 파일을 가져옵니다.
7. 적용 단추를 클릭합니다.