import Product from "./product.js";

function main() {
  let Productlist = initData();
  console.log(Productlist);
  let choose = -1;
  do {
    choose = Number(
      prompt(
        "--- Quản lý sản phẩm ---\n" +
          "1. Hiển thị danh sách sản phẩm\n" +
          "2. Thêm mới sản phẩm\n" +
          "3. Chỉnh sửa sản phẩm\n" +
          "4. Xóa nhân viên\n" +
          "-----------------------\n" +
          "=> Mời bạn chọn chức năng muốn sử dụng:\n" +
          "Hoặc bấm phím 0 để thoát chương trình!"
      )
    );

    switch (choose) {
      case 0:
        break;
      case 1:
        displayList(Productlist);
        break;
      case 2:

        let id;
        let name;
        let price;
        let quantity;
        let total;
         id = prompt('Please enter id:');
        if (id === null) { // Handle user clicking "Cancel"
            alert('ID is required.');
            break; // Exit the loop
        }
        name = prompt('Please enter name:');
        if (name === null) { // Handle user clicking "Cancel"
            alert('Name is required.');
            break; // Exit the loop
        }
        price = prompt('Please enter price:');
        if (price === null) { // Handle user clicking "Cancel"
            alert('Price is required.');
            break; // Exit the loop
        }
        quantity = prompt('Please enter quantity:');
        if (quantity === null) { // Handle user clicking "Cancel"
            alert('Quantity is required.');
            break; // Exit the loop
        }
        total = prompt('Total',price*quantity);
        if (total === null) { // Handle user clicking "Cancel"
            alert('Total is required.');
            break; // Exit the loop
        }
        return {id,name,price,quantity,total};

      case 3:
        alert("Chức năng 3 đang cập nhật...");
        break;
      case 4:
        alert("Chức năng 4 đang cập nhật...");
        break;
      default:
        alert("Chức năng không hợp lệ!");
        break;
    }
  } while (choose != 0);
}

main();

function initData() {
  let ProductA = new Product(1, "bút", 100, 20);
  let ProductB = new Product(2, "sách", 300, 10);
  let ProductC = new Product(3, "thước", 150, 30);

  let Productlist = new Array();
  Productlist.push(ProductA);
  Productlist.push(ProductB);
  Productlist.push(ProductC);

  return Productlist;
}


function displayList(ProductArray) {
  let result = "Danh sách sản phẩm hiện tại là:\n";
  for (let i = 0; i < ProductArray.length; i++) {
    console.log(ProductArray[i]);
    result += `Id: ${ProductArray[i].id}, Name: ${ProductArray[i].name}, Price: ${ProductArray[i].Price}, Quanlity: ${ProductArray[i].Quanlity}, Total: ${ProductArray[i].Price * ProductArray[i].Quanlity}\n`;
  }
  alert(result);
}
 function addProduct(){
  let [id, name, Price, Quanlity] = [
    prompt("Nhập id:"),
    prompt("Nhập Name:"),
    prompt("Nhập Price:"),
    prompt("Nhập Quantity:")
  ];
  return { id, name, Price, Quanlity };
};
