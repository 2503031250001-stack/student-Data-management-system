var app = angular.module("studentApp", []);

app.controller("StudentController", function ($scope) {

    $scope.students = [
        {
            name: "Aditya",
            age: 20,
            course: "BCA"
        },
        {
            name: "Rahul",
            age: 21,
            course: "B.Tech"
        }
    ];

    $scope.student = {};
    $scope.editMode = false;
    $scope.editIndex = -1;

    $scope.addStudent = function () {

        if ($scope.editMode) {

            $scope.students[$scope.editIndex] = angular.copy($scope.student);

            $scope.editMode = false;

        } else {

            $scope.students.push(angular.copy($scope.student));
        }

        $scope.student = {};

    };

    $scope.deleteStudent = function (index) {

        $scope.students.splice(index, 1);

    };

    $scope.editStudent = function (index) {

        $scope.student = angular.copy($scope.students[index]);

        $scope.editMode = true;

        $scope.editIndex = index;

    };

});