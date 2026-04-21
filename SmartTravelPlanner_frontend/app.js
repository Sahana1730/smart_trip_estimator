var app = angular.module("tripApp", []);

app.controller("MainController", function($scope) {

    // Realistic data
    const data = {
        Goa: {
            hotel: { low: 1000, mid: 3000, high: 7000 },
            food: 800,
            travel: 500
        },
        Manali: {
            hotel: { low: 800, mid: 2500, high: 6000 },
            food: 700,
            travel: 400
        },
        Mumbai: {
            hotel: { low: 1500, mid: 4000, high: 9000 },
            food: 1000,
            travel: 700
        }
    };

    $scope.savedTrips = JSON.parse(localStorage.getItem("trips")) || [];

    $scope.calculate = function() {

        if (!$scope.city || !$scope.days || !$scope.budget) {
            alert("Please fill all fields");
            return;
        }

        let cityData = data[$scope.city];

        let hotelPerDay = cityData.hotel[$scope.budget];

        let hotel = hotelPerDay * $scope.days;
        let food = cityData.food * $scope.days;
        let travel = cityData.travel * $scope.days;

        let total = hotel + food + travel;

        $scope.result = {
            hotel: hotel,
            food: food,
            travel: travel,
            total: total
        };
    };

    $scope.saveTrip = function() {

        let trip = {
            city: $scope.city,
            days: $scope.days,
            total: $scope.result.total
        };

        $scope.savedTrips.push(trip);

        localStorage.setItem("trips", JSON.stringify($scope.savedTrips));
    };
});