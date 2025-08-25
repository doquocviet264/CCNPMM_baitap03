import { Sequelize } from 'sequelize';

// Khởi tạo Sequelize instance
const sequelize = new Sequelize('node_fulltask', 'root', '1234', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
});

// Hàm kết nối DB với kiểu trả về là Promise<void>
const connectDB = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log('Kết nối thành công');
    } catch (error) {
        console.error('Không kết nối được:', error);
    }
};

export default connectDB;
