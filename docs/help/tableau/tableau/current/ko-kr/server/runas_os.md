---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24c89c18230e46d8728bb0b5e9e10d815b5fb511f6b6156fa1b290af42c8be4a
title: 운영 체제로 작동할 '서비스 계정' 서비스 계정 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3aa3d4e8088c0f8b50996a4981ed97efde0fd02e32e5653ee62d48ac0d04d363
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 운영 체제로 작동할 '서비스 계정' 서비스 계정 설정

Tableau Server에서 Kerberos 위임을 사용하려면 '서비스 계정' 서비스 계정이 각 Tableau Server 노드에서 운영 체제로 작동하도록 구성되어야 합니다.

1. Tableau Server를 실행하는 컴퓨터에서 시작 > 제어판 > 관리 도구 > 로컬 보안 정책을 선택합니다.
2. 로컬 보안 설정 창에서 로컬 정책을 확장하고 사용자 권한 할당을 클릭한 다음 운영 체제의 일부로 작동을 마우스 오른쪽 단추로 클릭하고 속성을 선택합니다.
    
    !['운영 체제의 일부로 작동' 설정이 하이라이트된 사용자 권한 할당 설정을 표시한 로컬 보안 정책 창입니다.](/tableau/current/ko-kr/server/ko-kr/Img/runas_os.png)
3. 운영 체제의 일부로 작동 속성 창에서 사용자 또는 그룹 추가를 클릭합니다.
4. Tableau Server '서비스 계정' 서비스 계정에 대해 `<domain>\<username>`을 입력하고(예: `MYCOMPANY\tableau_server`) 이름 확인을 클릭합니다.
5. 계정이 올바르게 확인되면 계정에 밑줄이 표시됩니다. 확인을 클릭합니다.
6. 확인을 클릭하여 로컬 보안 정책 창을 닫습니다.