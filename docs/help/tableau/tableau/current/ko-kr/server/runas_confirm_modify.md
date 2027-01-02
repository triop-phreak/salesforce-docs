---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a74f7756dd9ac2110c904fa4f2387f63f716b521e60d94a0ef68f420289dc448
title: 레지스트리 사용 권한 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67754c2a1ea691bc7381f1990dd1e42405488bd47f198ba3a8e797ca748b6344
description: Verify and set registry permissions for the Run As service account.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 레지스트리 사용 권한 확인

Tableau Server 서비스가 실행하는 계정에는 로컬 컴퓨터의 레지스트리를 수정할 수 있는 권한이 필요합니다.

다중 노드 클러스터에서는 클러스터의 tsm 노드에만 레지스트리 사용 권한이 부여됩니다.

'서비스 계정' 서비스 계정을 업데이트한 경우 지정한 계정의 Tableau 컴퓨터에 대한 레지스트리 사용 권한이 TSM을 통해 구성됩니다. 이러한 사용 권한을 수동으로 적용할 필요는 없습니다.

‘서비스 계정’ 서비스 계정에 `HKEY_LOCAL_MACHINE\Software\Tableau` 레지스트리 분기에 대한 사용 권한이 부여되었는지 확인하십시오. '서비스 계정' 서비스 계정으로 지정한 계정이 로컬 관리 그룹의 멤버이거나 도메인 관리자 보안 그룹의 멤버인 경우 계정이 사용 권한 페이지에 표시되지 않습니다.

## 사용 권한

TSM은 이러한 분기에 읽기 권한과 다음 특별 권한을 부여합니다.

- 값 쿼리
- 값 설정
- 하위 키 만들기
- 하위 키 열거
- 알림
- DAC 쓰기
- 소유자 쓰기
- 읽기 제어

레지스트리 디렉터리의 사용 권한을 보거나 편집하려면:

1. Windows 실행에서 `regedit`를 입력하고 **확인**을 클릭하여 레지스트리 편집기를 엽니다.
2. 레지스트리 편집기에서 사용 권한을 보거나 편집할 디렉터리로 이동합니다. 디렉터리를 마우스 오른쪽 단추로 클릭하고 **사용 권한...**을 클릭합니다.
3. 사용 권한의 보안 탭에서 '서비스 계정' 서비스 계정을 선택한 다음 **고급**을 클릭합니다.  
    '서비스 계정' 서비스 계정을 추가하는 경우 **추가**를 클릭하고 Windows 프로세스에 따라 사용자 계정을 보안 탭에 추가합니다. 계정을 추가한 후에는 '서비스 계정' 서비스 계정을 선택하고 **고급**을 클릭합니다.
4. 고급 보안 설정의 사용 권한 탭에서 '서비스 계정' 서비스 계정을 선택한 다음 **편집**을 클릭합니다.
5. 사용 권한 항목의 기본 권한 아래에서 **읽기** 권한과 **특별 권한**이 선택되었는지 확인합니다. **이 컨테이너에 있는 개체 및/또는 컨테이너에만 사용 권한 적용**이 선택되지 않았는지 확인합니다.
6. 특별 권한을 보거나 편집하려면 **고급 권한 표시**를 클릭합니다.
7. 고급 권한 아래에서 이 항목의 시작 부분에 열거된 사용 권한이 선택되었는지 확인합니다. **이 컨테이너에 있는 개체 및/또는 컨테이너에만 사용 권한 적용**이 선택되지 않았는지 확인합니다.
8. 새 사용 권한을 설정한 경우 여러 창에서 **확인**을 클릭하여 마칩니다. 사용 권한을 보고 아무것도 편집하지 않은 경우 **취소**를 클릭하여 모든 창을 닫습니다.