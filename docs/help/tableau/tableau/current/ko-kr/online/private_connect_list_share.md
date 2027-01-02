---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ed1b254024dd5c3840d4ee6d37d1e7b55dc347231c5850cb0e4af34c4927d4f
title: 아웃바운드 비공개 연결 나열 및 공유
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7492b4bd91a1dffc4d260accab303b704cb7983bee32e093baf1cc3d0c9e853
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 아웃바운드 비공개 연결 나열 및 공유

## Cloud 관리자

Cloud 관리자는 TCM(Tableau Cloud Manager)의 설정에서 비공개 연결 탭을 사용하여 모든 비공개 연결을 볼 수 있습니다.

- TCM(Tableau Cloud Manager)에 로그인합니다.
- 설정으로 이동합니다.
- 비공개 연결 탭을 선택합니다.

![Cloud 관리자의 비공개 연결 테이블](/tableau/current/ko-kr/online/ko-kr/Img/private_connect_cloud_admin_private_connection_table.png)

TCM 설정의 비공개 연결 목록에는 상태 또는 사이트 할당에 관계없이 모든 비공개 연결이 포함됩니다.

비공개 연결 탭이 표시되지 않으면 Tableau 계정 관리자에게 문의하여 Tableau Cloud를 Enterprise 또는 Tableau+ 라이선스 버전으로 사용하고 있는지, 그리고 비공개 연결 끝점 추가 기능 라이선스가 하나 이상 있는지 확인하십시오.

## 사이트 관리자

사이트 관리자는 사용 가능한 비공개 연결을 사이트 설정의 비공개 연결 탭에서 볼 수 있습니다.

1. Tableau Cloud 사이트에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.

![사이트 관리자의 비공개 연결 테이블](/tableau/current/ko-kr/online/ko-kr/Img/private_connect_site_admin_private_connection_table.png)

비공개 연결 탭이 표시되지 않거나 비공개 연결 목록이 부정확하거나 불완전해 보이는 경우 Cloud 관리자에게 문의하십시오.

## Creator와 비공개 연결 공유

Creator는 AWS 호스팅 데이터에 연결하기 위해 비공개 연결의 연결 주소가 필요합니다. Cloud 관리자 및 사이트 관리자는 비공개 연결 테이블에서 연결 주소를 가져와 Creator 또는 이를 지원하는 그룹에 제공합니다. 전체 주소는 길이로 인해 잘리는 경우가 많으며 연결 주소를 복사하는 가장 쉬운 방법은 동작(...) 메뉴를 사용하는 것입니다.

1. 비공개 연결 목록에서 비공개 연결을 찾습니다.
2. 동작(...) 메뉴에서 연결 주소 복사를 선택하여 전체 연결 주소를 클립보드에 복사합니다.
3. Creator와 연결 주소를 공유합니다.
    
    **참고:** 연결 주소를 있는 그대로 공유하십시오. 주소에 `https://` 또는 다른 요소를 추가하지 마십시오.

통합 문서 및 데이터 원본 연결 대화 상자에서 Creator가 다른 서버 이름과 유사한 방식으로 비공개 연결의 연결 주소를 입력합니다. Creator가 다른 연결 대화 상자 필드(예: 포트, 데이터베이스 이름 또는 인증)를 비공개가 아닌 일반 버전의 연결과 동일하게 채웁니다.