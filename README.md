npm install
npm test
npm run build

Since collection_1 and collection_2 are already sorted from smallest to largest, I used a two-pointer approach to merge them — basically comparing the front elements of both arrays and picking the smaller one each time.
For collection_3, since it's sorted from largest to smallest, I just reversed it manually using a simple loop so it becomes ascending, then merged it in the same way.
No sort functions were used at any point. For unit tests I used Jest and covered a few different cases like normal arrays, empty arrays, and arrays with duplicate values to make sure everything works correctly.