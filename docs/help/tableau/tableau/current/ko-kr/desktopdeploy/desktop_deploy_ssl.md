---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08a7c4854e6ae46bc812efb1600bdaa1416e471b6ed3ea3b6c9285c85d4b4ec5
title: SSL 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b4970b3f47f77b621504ae26f7d31ccc5a3fce5556d462ff7811f71b907747d
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SSL 구성

필요한 경우 SSL(Secure Socket Layer) 암호화를 구성하여 Tableau Desktop 및 Prep Builder를 SSL 사용 서버에 연결할 수 있습니다. Tableau Desktop과 Prep이 설치되어 있는 컴퓨터에 필요한 루트 인증서가 설치되어 있는지 확인해야 합니다.

**중요:** Tableau가 OpenSSL 3.1.0에서 OpenSSL 3.4.0으로 업그레이드하고 있습니다. 이 변경 사항은 Tableau Cloud의 경우 2025년 6월에 적용되고, Tableau Desktop 및 Prep의 경우 버전 2025.2.0에 적용됩니다. Tableau Server는 버전 2025.3에서 OpenSSL 3.4.0을 사용하기 시작합니다. 이 변경 사항은 OpenSSL 3.4.0이 기본적으로 2048비트 이상의 키가 필요한 수준 2 보안을 사용하므로 중요합니다. Tableau는 수년간 이 길이의 키를 권장해 왔지만, 수준 1 보안을 사용하도록 선택한 경우 새 키 쌍을 생성하고 배포해야 합니다. 권장대로 2048비트 이상 키를 생성하고 사용한 경우 아무 조치가 필요하지 않습니다. 키 생성에 대한 자세한 내용은 Tableau Server 도움말에서 [SSL 키 생성](https://help.tableau.com/current/server/ko-kr/ssl_cert_create.htm#generate-a-key)을 참조하십시오.

이러한 단계는 IT 부서 또는 시스템 관리자의 도움을 받아 완료해야 합니다.

SSL 암호화를 사용하도록 Tableau Server를 구성하는 방법에 대한 자세한 내용은 [외부 SSL 구성](https://help.tableau.com/current/server/ko-kr/ssl_config.htm)을 참조하십시오.

## Tableau Desktop 및 Tableau Prep Builder에 대한 SSL 구성

**Windows**

1. 인증서 파일(.crt)을 Tableau Desktop 또는 Tableau Prep Builder가 실행되는 컴퓨터로 복사합니다.
2. 인증서 파일을 두 번 클릭하고 인증서 설치를 클릭한 후 **다음**을 클릭합니다.
3. 모든 인증서를 다음 저장소에 저장을 선택합니다.
    
    신뢰할 수 있는 루트 인증 기관을 찾아 선택한 후 확인 > 다음 > 마침을 클릭합니다.
4. Tableau Server에 SSL 인증서 체인 파일이 구성되어 있는지 확인합니다.
5. 인증서 가져오기를 마칠 때까지 기다린 후 확인을 클릭합니다.
6. Windows 인증서 저장소에서 Tableau Server CA의 인증서가 중복되지 않는지 확인합니다.
    
    1. 시작 메뉴에서 `certmgr`을 입력하여 컴퓨터 인증서 관리를 엽니다.
    2. 신뢰할 수 있는 루트 인증 기관 > 인증서로 이동합니다.
    3. Tableau Server의 인증서가 중복되었다면 각 인증서를 열고 자세히 탭에서 일련 번호를 확인합니다.
    4. 올바른 Tableau Server 인증서와 일련 번호가 일치하지 않는 모든 Tableau Server 인증서를 삭제합니다.
    5. 중간 인증 기관 > 인증서에서 모든 중복 Tableau Server 인증서에 대해 3단계와 4단계를 반복합니다.

**Mac**

1. Tableau Server에 SSL 인증서 체인 파일이 구성되어 있는지 확인합니다.
2. 컴퓨터의 키 체인에 루트 인증서를 추가하여 컴퓨터에서 해당 인증 기관을 신뢰하도록 하십시오. 자세한 내용은 Apple 지원 사이트에서 [Mac용 키체인 접근을 사용하여 키체인에 인증서 추가하기](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac)를 참조하십시오.
    
    **고지 사항:** Tableau는 외부 웹 사이트 링크의 정확성 및 관련성뿐 아니라 최신 상태가 유지되도록 항상 최선을 다하지만 외부 공급자에 의해 유지 관리되는 페이지가 정확하며 최신 상태인지에 대해 책임을 지지 않습니다. 외부 사이트 콘텐츠와 관련된 질문은 해당 사이트에 문의하십시오.