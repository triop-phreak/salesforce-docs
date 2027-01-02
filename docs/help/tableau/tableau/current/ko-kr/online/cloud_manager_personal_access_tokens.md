---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0b2be48be45b08cf67d2ba86b1385a369f01858c892c85805342d2ac06dc712
title: Tableau Cloud Manager용 개인용 액세스 토큰
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 450f7f1b05866117692117c689dee4214d5b52308cea7a10f03e4d39474e2982
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager용 개인용 액세스 토큰

PAT(개인용 액세스 토큰)은 장시간 유지되는 인증 토큰을 만들 수 있는 기능을 제공합니다. PAT를 사용하면 하드 코딩된 자격 증명(사용자 이름 및 비밀번호)이나 대화형 로그인 없이도 TCM(Tableau Cloud Manager) REST API에 로그인할 수 있습니다. 자세한 내용은 [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/ko-kr/index.html)를 참조하십시오.

> [!WARNING]
> 
> **중요:** TCM PAT는 Tableau REST API에 로그인하는 데 사용할 수 없습니다. Tableau REST API에 인증하려면 Tableau Cloud에서 생성된 PAT를 사용해야 합니다. Tableau Cloud와 함께 PAT를 사용하는 방법에 대한 자세한 내용은 [개인용 액세스 토큰](https://help.tableau.com/current/online/ko-kr/security_personal_access_tokens.htm)을 참조하십시오.

Tableau Cloud Manager REST API를 사용하여 만든 자동화된 스크립트 및 작업용으로 PAT를 만드는 것이 좋습니다.

- **보안 향상**: PAT를 사용하면 자격 증명이 손상된 경우 위험을 줄일 수 있습니다. 사용자 이름 및 비밀번호를 사용하는 대신 개인용 액세스 토큰을 자동화된 작업에 사용하여 자격 증명 손상의 영향을 줄일 수 있습니다. PAT가 실패하거나 위험을 초래하는 자동화에 사용되거나 손상된 경우 사용자의 자격 증명을 교체하거나 해지하는 대신 PAT만 해지하면 됩니다.
- **자동화 관리**: 실행되는 각 스크립트 또는 작업에 대해 PAT를 만들 수 있습니다. 이렇게 하면 조직 전체에서 자동화 작업을 격리하고 검토할 수 있습니다. 또한 자격 증명이 스크립트에 하드 코딩되는 경우와 달리 PAT를 사용하면 사용자 계정의 비밀번호 재설정 또는 메타데이터 변경(사용자 이름, 이메일 등)으로 자동화가 중단뙤지 않습니다.

참고:

- Tableau 인증과 MFA(다단계 인증)를 사용하는 TCM(Tableau Cloud Manager)에 Tableau Cloud Manager REST API 로그인 요청을 하려면 PAT가 필요합니다.
- PAT는 TCM에 대한 범용 클라이언트 액세스에 사용되지 않습니다.
- TCM 인증 방법이 변경되면 PAT는 자동으로 해지됩니다.
- Tableau Cloud Manager REST API에 처음 로그인하는 경우 아래에 설명된 절차에 따라 TCM UI를 사용하거나 TCM REST API 도움말의 [인증](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/authentication.html)에서 PAT를 만들어야 합니다.

## 개인용 액세스 토큰 이해

PAT(개인용 액세스 토큰)가 만들어질 때 토큰은 해시 처리되어 리포지토리에 저장됩니다. PAT가 해시되고 저장되면 PAT 암호가 사용자에게 한 번 표시되고 대화 상자를 닫은 후에는 더 이상 액세스할 수 없습니다. 따라서 사용자는 PAT를 안전한 장소에 복사하고 비밀번호와 마찬가지로 처리하라는 지시를 받습니다.

런타임에 PAT가 사용될 때 TCM(Tableau Cloud Manager)은 사용자가 제공한 PAT를 리포지토리에 저장된 해시 처리된 값과 비교합니다. 일치하는 경우 인증된 세션이 시작됩니다. 권한 부여의 컨텍스트에서 PAT로 인증된 TCM 세션은 PAT 소유자와 동일한 액세스 및 권한을 갖습니다.

### PAT 만료 정보

PAT(개인용 액세스 토큰)는 연속 15일 동안 사용하지 않거나 PAT를 생성할 때 선택한 토큰 만료 값 중 먼저 도래하는 시간에 만료됩니다.

PAT가 만료된 후에는 인증에 사용할 수 없으며 Cloud 관리자의 내 계정 설정 페이지에서 제거됩니다.

## Cloud 관리자의 개인용 액세스 토큰 관리 작업

### PAT 만들기

이 절차를 수행하려면 암호를 파일에 복사해야 합니다. 암호는 자동화 스크립트에 포함하는 문자열이며 TCM(Tableau Cloud Manager)에 인증하는 데 사용됩니다. 암호를 비밀번호와 마찬가지로 취급하십시오. 암호를 보호하고 다른 사람과 공유해서는 안 됩니다.

PAT를 만들려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 페이지 맨 위에서 프로필 이미지나 이니셜을 클릭한 다음 내 계정 설정을 선택합니다.
3. 개인용 액세스 토큰 아래에서 토큰 만들기를 클릭합니다.
4. 토큰 이름 필드에 토큰을 설명하는 이름을 입력합니다.
5. 토큰 만료 날짜를 선택하고 토큰 만들기를 클릭합니다.
6. 개인용 액세스 토큰 대화 상자에서 암호 복사를 클릭합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/pats_secret.png)
7. 암호를 파일에 붙여 넣고 안전한 위치에 저장합니다.
8. 작업을 마쳤으면 완료를 클릭합니다.

**참고:** 사용자는 최대 104개의 PAT를 보유할 수 있습니다.

### PAT 해지

Cloud 관리자는 다음 단계를 사용하여 내 계정 설정 페이지에서 PAT를 해지할 수 있습니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 페이지 맨 위에서 프로필 이미지나 이니셜을 클릭한 다음 내 계정 설정을 선택합니다.
3. 개인용 액세스 토큰 섹션 아래에서 해지하려는 PAT를 식별한 다음 토큰 해지를 클릭합니다.
4. 삭제 대화 상자에서 삭제를 클릭합니다.