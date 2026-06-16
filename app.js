const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    if (req.url == '/') {
        let data = fs.readFileSync('data.json', 'utf-8')
        let datanew = JSON.parse(data)
        console.log(datanew)
        let blank = ""
        datanew.map((el) => {
            blank += fs.readFileSync('item-card.html', 'utf-8')
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%productname%%>>', el.productName)
                .replace('<<%%organic%%>>', el.organic)
                .replace('<<%%quantity%%>>', el.quantity)
                .replace('<<%%price%%>>', el.price)
                .replace('<<%%detail%%>>', el.detail)
        })

        let alldata = fs.readFileSync('item.html', 'utf-8').replace('<%%allitem%%>', blank)
        res.write(alldata)
    } else if (req.url == '/product') {
        let data = fs.readFileSync('data.json', 'utf-8')
        let datanew = JSON.parse(data)
        console.log(datanew)
        let blank = ""
        datanew.map((el, index) => {
            blank = blank + fs.readFileSync('product-card.html', 'utf-8')
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%image%%>>', el.image)
                .replace('<<%%productname%%>>', el.productName)
                .replace('<<%%from%%>>', el.from)
                .replace('<<%%vitamin%%>>', el.nutrients)
                .replace('<<%%quantity%%>>', el.quantity)
                .replace('<<%%price%%>>', el.price)
                .replace('<<%%price%%>>', el.price)
                .replace('<<%%discription%%>>', el.description)
        })

        let alldata = fs.readFileSync('product.html', 'utf-8').replace('<%%allproduct%%>', blank)
        res.write(alldata)
    }

    res.end()
})

server.listen(3000);