function compareArrays(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  return arr1.every((element, index) => element === arr2[index]);
}

function getUsersNamesInAgeRange(users, gender) {
  const filteredUsers = users.filter(user => user.gender === gender);
  
  if (filteredUsers.length === 0) {
    return 0;
  }

  const sumAges = filteredUsers.reduce((sum, user) => sum + user.age, 0);
  const averageAge = sumAges / filteredUsers.length;
  
  // Округление до одного знака после запятой (как в тесте 27.4)
  return Number(averageAge.toFixed(1));
}