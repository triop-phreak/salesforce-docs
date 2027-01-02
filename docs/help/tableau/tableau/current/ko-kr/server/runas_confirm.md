---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecba04f2a7518ba64fc3bf6811b54b3d38ff1a191075f4cf53e98f68f4b2af8a
title: 필수적인 '서비스 계정' 서비스 계정 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_confirm.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0524177a8cc8bc1d6e20ca77aceca0850477ff3c728eb042b9c353342581f05
description: Understand the required settings and permissions for the Run As service account.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필수적인 '서비스 계정' 서비스 계정 설정

'서비스 계정' 서비스 계정에는 파일 및 레지스트리 설정을 수정할 수 있는 권한이 필요합니다. 또한 '서비스 계정' 서비스 계정은 Tableau Server 응용 프로그램 관리자 서비스(tabsv)의 보안 컨텍스트로 사용되므로 서비스로 로그온할 수 있는 권한도 계정에 부여되어야 합니다.

이러한 사용 권한은 ['서비스 계정' 서비스 계정 변경](https://help.tableau.com/current/server/ko-kr/runas_acct.htm) 항목에 설명된 대로 Tableau Server 구성에서 '서비스 계정 사용자' 계정을 업데이트할 때 자동으로 설정됩니다.

'서비스 계정' 서비스 계정을 변경한 경우 이전 계정에 대한 사용 권한을 취소하는 것이 좋습니다. ['서비스 계정' 서비스 계정 사용 권한 취소](https://help.tableau.com/current/server/ko-kr/runas_change.htm)를 참조하십시오.

'서비스 계정' 서비스 계정에 사용하는 계정은 로컬 관리자 또는 도메인 관리자 계정의 멤버가 아니어야 합니다. 대신, '서비스 계정' 서비스 계정의 관리자가 아닌 도메인 사용자 계정을 사용하는 것이 좋습니다. 이러한 관리자 그룹의 멤버가 아닌 도메인 계정을 사용하는 것이 보안상 좋으며 특정 데이터 원본 및 폴더에 대한 액세스를 방지하는 데 도움이 될 수 있습니다. '서비스 계정' 서비스 계정을 만드는 경우 적용할 수 있는 모범 사례는 ['서비스 계정' 서비스 계정 만들기](https://help.tableau.com/current/server/ko-kr/runas_acct.htm#best)를 참조하십시오.

최근에 '서비스 계정' 서비스 계정을 변경했거나 사용 권한 오류가 발생한 경우 이 섹션을 사용하여 Tableau Server가 여기에 자세히 설명된 사용 권한 요구 사항을 충족하는지 확인하십시오. 분산 설치를 실행하는 경우 모든 '서비스 계정' 서비스 계정 사용 권한 구성이 모든 노드에서 같아야 합니다.

**참고:** Tableau Server 설치 프로그램에 의해 만들어진 파일을 숨기지 마십시오.

## 이 섹션의 다른 문서