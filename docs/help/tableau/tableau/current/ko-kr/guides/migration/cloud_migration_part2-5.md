---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85ac9519f8ca77ffa80198d7ba2a78e8db950bf7c52a6ff1529dcbba7475b438
title: 가상 연결 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5d8e901e11785e30470cff49713420aa6c40e3f312667765965fc351ebc59fb
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 가상 연결 마이그레이션

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

조직이 Tableau Server의 가상 연결을 사용하는 경우 계속 진행하기 전에 해당 연결을 마이그레이션해야 합니다. Tableau Server에 대해 가상 연결이 구성되어 있지 않은 경우 이 절차를 건너뜁니다.

Tableau Server에서 Tableau Cloud로 가상 연결을 마이그레이션하는 작업은 수동 프로세스입니다. Tableau Cloud 사이트에서 가상 연결(또는 게시된 데이터 원본과 가상 연결)을 다시 만들고 각 통합 문서의 데이터 원본을 새 가상 연결로 바꾼 다음 원래 통합 문서 데이터 원본의 계산 수식을 복사하여 업데이트된 통합 문서에 붙여 넣어야 합니다.

**1단계: Tableau Cloud에서 가상 연결 다시 만들기 및 테스트**

[가상 연결 만들기](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_conn.htm)를 참조하십시오.

**2단계: 가상 연결로 구축된 게시된 데이터 원본 다시 만들기**

가상 연결을 사용하는 모든 게시된 데이터 원본을 다시 만들어야 합니다.

1. [가상 연결 사용](https://help.tableau.com/current/online/ko-kr/dm_vconn_use.htm)의 절차를 따릅니다.
2. 원래 Server 데이터 원본을 정확하게 미러링할 수 있도록 Tableau Cloud에서 [게시된 데이터 원본을 만듭니다](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm). 다음 세부 정보가 일치해야 합니다.
    - 원래 데이터 원본의 모든 필드가 새 데이터 원본에 있어야 합니다.
    - 필드명: 대/소문자도 일치해야 합니다.
    - 측정값과 차원: 원래 필드에서 새 필드로 매핑되어야 합니다.
    - 기본 필드 설정: [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm)을 참조하십시오.
3. 데이터 원본에 Tableau Bridge가 필요한지 확인합니다.

**3단계: 통합 문서를 업데이트하여 이전 데이터 원본 바꾸기**

Tableau Cloud로 마이그레이션하려는 각 통합 문서에 대해 Tableau Desktop에서 다음 절차를 실행하십시오.

1. Tableau Server에 로그인하고 마이그레이션하려는 통합 문서로 이동한 다음 통합 문서를 다운로드합니다.
2. 통합 문서 내에서 **파일 > 닫기**를 선택합니다. Tableau Desktop을 닫지 마십시오.
3. **서버 > http://example에 로그인됨 > 로그아웃**을 선택하여 Tableau Server에서 로그아웃합니다. Tableau Server에 연결되어 있는 동안 로그아웃에 대한 경고가 표시됩니다. **확인**을 클릭합니다.
4. **서버 > 로그인> Tableau Cloud**를 선택하여 Tableau Cloud에 로그인합니다.
5. Desktop 홈 화면에서 통합 문서 파일을 선택하여 다시 엽니다.
    
    두 번의 _동작을 완료할 수 없습니다._ 오류 메시지가 수신됩니다. 오류 메시지를 닫습니다. 워크시트가 열리면 _워크시트 사용 불가능_ 메시지가 표시됩니다. 기본 창에서 연결을 편집하지 마십시오.
6. 이미 새 게시된 데이터 원본을 만든 경우 8단계로 건너뜁니다. 그렇지 않은 경우 **데이터 > 새 데이터 원본**으로 이동하여 데이터 원본을 업데이트합니다.
    
    - 이 통합 문서에 대해 만든 새 가상 연결로 이동한 다음 **연결**을 클릭합니다.
    - 원래 Tableau Server 통합 문서를 열고 수식을 복사합니다. 업데이트된 Cloud 통합 문서에 수식을 붙여 넣습니다.
7. 이전 데이터 원본과 정확히 일치하는 새 데이터 원본을 만듭니다. 필드명은 정확하게 일치해야 합니다.
8. 데이터 원본을 바꿉니다. 데이터 탭에서, 방금 만든 데이터 원본을 마우스 오른쪽 단추로 클릭한 다음 **데이터 원본 바꾸기**를 클릭합니다. **데이터 원본 바꾸기**의 **교체** 선택 도구에서 올바른 원본을 지정한 다음 **확인**을 클릭합니다.
9. 이전 데이터 원본을 마우스 오른쪽 단추로 클릭한 다음 **닫기**를 선택합니다.
10. 다음과 같이 데이터 원본을 게시합니다.
    - Tableau Cloud와 별도로 **게시 > 데이터 원본 > 데이터 원본 이름**을 선택합니다.
    - 통합 문서에 내장된 경우 **게시 > 통합 문서**를 선택합니다.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. **현재 위치**: 가상 연결 마이그레이션
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm#clou)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)